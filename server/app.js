const express = require("express");
const market = require("./market");
const { applyTrade, isFillable, marginFor, round } = require("./engine");
const { reset } = require("./seed");
const m = require("./models");

const MAX_WATCHLIST = 50;
const MAX_FUNDS = 10_000_000;

// Every write goes through one queue so two requests can't spend the same cash.
let queue = Promise.resolve();
const locked = (fn) => {
  const run = queue.then(fn);
  queue = run.catch(() => {});
  return run;
};

class BadRequest extends Error {
  status = 400;
}
const check = (ok, message) => {
  if (!ok) throw new BadRequest(message);
};
const positive = (v) => typeof v === "number" && Number.isFinite(v) && v > 0;
const text = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** Fill an order at `ltp`, updating cash and the holding/position. */
async function execute(order, ltp) {
  const account = await m.AccountModel.findOne();
  const Book = order.product === "CNC" ? m.HoldingsModel : m.PositionsModel;
  const current = await Book.findOne({ name: order.name });
  try {
    const { cash, entry } = applyTrade(account.cash, current, {
      qty: order.qty,
      price: ltp,
      mode: order.mode,
      product: order.product,
    });
    account.cash = cash;
    await account.save();
    if (entry) await Book.updateOne({ name: order.name }, entry, { upsert: true });
    else await Book.deleteOne({ name: order.name });
    order.set({ status: "COMPLETE", price: ltp });
  } catch (err) {
    order.set({ status: "REJECTED", reason: err.message });
  }
  return order.save();
}

/** Called after each market tick: fill limit orders and fire alerts. */
const processTick = () =>
  locked(async () => {
    for (const order of await m.OrdersModel.find({ status: "PENDING" }).sort({ createdAt: 1 })) {
      const ltp = market.price(order.name);
      if (isFillable(order, ltp)) await execute(order, ltp);
    }
    for (const alert of await m.AlertModel.find({ triggeredAt: null })) {
      const ltp = market.price(alert.name);
      const hit = alert.direction === "ABOVE" ? ltp >= alert.target : ltp <= alert.target;
      if (hit) await alert.set({ triggeredAt: new Date() }).save();
    }
  });

const app = express();
app.use(express.json({ limit: "20kb" }));
const api = express.Router();
app.use("/api", api);

const latest = (Model, filter = {}) => Model.find(filter).sort({ createdAt: -1 }).limit(200).lean();

api.get("/state", async (req, res) => {
  const [account, holdings, positions, orders, ledger, alerts] = await Promise.all([
    m.AccountModel.findOne().lean(),
    m.HoldingsModel.find().sort({ name: 1 }).lean(),
    m.PositionsModel.find().sort({ name: 1 }).lean(),
    latest(m.OrdersModel),
    latest(m.LedgerModel),
    latest(m.AlertModel),
  ]);
  res.json({
    cash: account.cash,
    watchlist: account.watchlist,
    stocks: market.stocks(),
    indices: market.indices(),
    holdings,
    positions,
    orders,
    ledger,
    alerts,
  });
});

api.get("/history/:name", (req, res) => {
  check(market.has(req.params.name), "Unknown instrument");
  res.json(market.history(req.params.name));
});

api.post("/orders", async (req, res) => {
  const { name, qty, price, mode, product, type } = req.body ?? {};
  check(market.has(name), "Unknown instrument");
  check(Number.isInteger(qty) && qty > 0 && qty <= 100000, "Quantity must be a whole number from 1 to 100000");
  check(["BUY", "SELL"].includes(mode), "Invalid side");
  check(["CNC", "MIS"].includes(product), "Invalid product");
  check(["MARKET", "LIMIT"].includes(type), "Invalid order type");
  check(type === "MARKET" || positive(price), "Limit price must be above 0");

  const order = await locked(async () => {
    const ltp = market.price(name);
    const draft = new m.OrdersModel({
      name, qty, mode, product, type,
      price: type === "MARKET" ? ltp : round(price),
      status: "PENDING",
    });
    if (type === "MARKET" || isFillable(draft, ltp)) return execute(draft, ltp);

    // Resting limit order: reject now if it could never be honoured.
    if (mode === "BUY") {
      const { cash } = await m.AccountModel.findOne().lean();
      check(marginFor(qty, draft.price, product) <= cash, "Insufficient funds");
    } else {
      const Book = product === "CNC" ? m.HoldingsModel : m.PositionsModel;
      const held = await Book.findOne({ name }).lean();
      check(held && held.qty >= qty, "Not enough shares to sell");
    }
    return draft.save();
  });

  if (order.status === "REJECTED") return res.status(400).json({ error: order.reason });
  res.status(201).json(order);
});

api.delete("/orders/:id", async (req, res) => {
  const order = await locked(() =>
    m.OrdersModel.findOneAndUpdate(
      { _id: req.params.id, status: "PENDING" },
      { status: "CANCELLED" },
      { new: true }
    )
  );
  check(order, "Order is no longer pending");
  res.json(order);
});

api.post("/funds", async (req, res) => {
  const { type, amount } = req.body ?? {};
  check(["ADD", "WITHDRAW"].includes(type), "Invalid transaction type");
  check(positive(amount) && amount <= MAX_FUNDS, `Amount must be between 0 and ${MAX_FUNDS}`);
  const value = round(amount);
  check(value > 0, "Amount is too small");

  await locked(async () => {
    const account = await m.AccountModel.findOne();
    check(type === "ADD" || value <= account.cash, "Amount exceeds available cash");
    account.cash = round(account.cash + (type === "ADD" ? value : -value));
    await account.save();
    await m.LedgerModel.create({ type, amount: value });
  });
  res.status(201).json({ ok: true });
});

api.put("/watchlist/:name", async (req, res) => {
  check(market.has(req.params.name), "Unknown instrument");
  await locked(async () => {
    const account = await m.AccountModel.findOne();
    if (account.watchlist.includes(req.params.name)) return;
    check(account.watchlist.length < MAX_WATCHLIST, "Watchlist is full");
    account.watchlist.push(req.params.name);
    await account.save();
  });
  res.json({ ok: true });
});

api.delete("/watchlist/:name", async (req, res) => {
  await locked(() => m.AccountModel.updateOne({}, { $pull: { watchlist: req.params.name } }));
  res.json({ ok: true });
});

api.post("/alerts", async (req, res) => {
  const { name, target } = req.body ?? {};
  check(market.has(name), "Unknown instrument");
  check(positive(target), "Target price must be above 0");
  const direction = target >= market.price(name) ? "ABOVE" : "BELOW";
  res.status(201).json(await m.AlertModel.create({ name, target: round(target), direction }));
});

api.delete("/alerts/:id", async (req, res) => {
  await m.AlertModel.deleteOne({ _id: req.params.id });
  res.json({ ok: true });
});

api.get("/tickets", async (req, res) => res.json(await latest(m.TicketModel)));

api.post("/tickets", async (req, res) => {
  const topic = text(req.body?.topic, 100);
  const subject = text(req.body?.subject, 150);
  const description = text(req.body?.description, 2000);
  check(topic && subject && description, "Topic, subject and description are required");
  res.status(201).json(await m.TicketModel.create({ topic, subject, description, status: "Open" }));
});

api.post("/signup", async (req, res) => {
  const name = text(req.body?.name, 100);
  const email = text(req.body?.email, 200).toLowerCase();
  check(name, "Name is required");
  check(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), "Enter a valid email");
  await m.SignupModel.updateOne({ email }, { name }, { upsert: true });
  res.status(201).json({ ok: true });
});

api.post("/reset", async (req, res) => {
  await locked(reset);
  res.json({ ok: true });
});

api.use((req, res) => res.status(404).json({ error: "Not found" }));

app.use((err, req, res, next) => {
  const status = err.name === "CastError" ? 400 : err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 500 ? "Something went wrong" : err.name === "CastError" ? "Invalid id" : err.message });
});

module.exports = { app, processTick };
