const m = require("./models");

const WATCHLIST = ["INFY", "ONGC", "TCS", "KPITTECH", "QUICKHEAL", "WIPRO", "M&M", "RELIANCE", "HUL"];
const OPENING_CASH = 100000;

const HOLDINGS = [
  ["BHARTIARTL", 2, 538.05], ["HDFCBANK", 2, 1383.4], ["HUL", 1, 2335.85],
  ["INFY", 1, 1350.5], ["ITC", 5, 202.0], ["M&M", 2, 809.9], ["RELIANCE", 1, 2193.7],
  ["SBIN", 4, 324.35], ["TATAPOWER", 5, 104.2], ["TCS", 1, 3041.7], ["WIPRO", 4, 489.3],
].map(([name, qty, avg]) => ({ name, qty, avg }));

async function reset() {
  await Promise.all(Object.values(m).map((model) => model.deleteMany({})));
  await m.AccountModel.create({ cash: OPENING_CASH, watchlist: WATCHLIST });
  await m.HoldingsModel.insertMany(HOLDINGS);
  await m.LedgerModel.create({ type: "OPENING", amount: OPENING_CASH });
}

async function seedIfEmpty() {
  if (!(await m.AccountModel.exists({}))) await reset();
}

module.exports = { reset, seedIfEmpty };
