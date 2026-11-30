import test from "node:test";
import assert from "node:assert";
import { charges } from "../src/data/charges.js";

test("delivery has no brokerage", () => {
  const c = charges({ buy: 100, sell: 110, qty: 100, intraday: false });
  assert.strictEqual(c.brokerage, 0);
  assert.strictEqual(c.gross, 1000);
  assert.ok(c.net < c.gross);
});

test("intraday brokerage is capped at ₹20 per leg", () => {
  const c = charges({ buy: 1000, sell: 1000, qty: 1000, intraday: true });
  assert.strictEqual(c.brokerage, 40);
});
