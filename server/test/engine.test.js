const test = require("node:test");
const assert = require("node:assert");
const { applyTrade, isFillable } = require("../engine");

const trade = (mode, qty, price, product = "CNC") => ({ mode, qty, price, product });

test("CNC buy averages the cost and debits full value", () => {
  const r = applyTrade(10000, { qty: 10, avg: 100 }, trade("BUY", 10, 200));
  assert.deepStrictEqual(r, { cash: 8000, entry: { qty: 20, avg: 150 } });
});

test("CNC sell credits value and closes an empty holding", () => {
  const r = applyTrade(0, { qty: 5, avg: 100 }, trade("SELL", 5, 120));
  assert.deepStrictEqual(r, { cash: 600, entry: null });
});

test("MIS blocks a fifth, then returns margin plus P&L", () => {
  const open = applyTrade(1000, null, trade("BUY", 10, 100, "MIS"));
  assert.strictEqual(open.cash, 800);
  const close = applyTrade(open.cash, open.entry, trade("SELL", 10, 90, "MIS"));
  assert.deepStrictEqual(close, { cash: 900, entry: null });
});

test("rejects overspending and overselling", () => {
  assert.throws(() => applyTrade(99, null, trade("BUY", 1, 100)), /Insufficient/);
  assert.throws(() => applyTrade(0, { qty: 1, avg: 1 }, trade("SELL", 2, 1)), /Only 1/);
  assert.throws(() => applyTrade(0, null, trade("SELL", 1, 1)), /Only 0/);
});

test("limit orders fill only at the limit or better", () => {
  assert.ok(isFillable({ mode: "BUY", price: 100 }, 99));
  assert.ok(!isFillable({ mode: "BUY", price: 100 }, 101));
  assert.ok(isFillable({ mode: "SELL", price: 100 }, 101));
  assert.ok(!isFillable({ mode: "SELL", price: 100 }, 99));
});
