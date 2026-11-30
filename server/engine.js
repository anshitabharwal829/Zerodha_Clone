// Pure money logic: no database, no clock. Long-only (no short selling).
const MIS_LEVERAGE = 5;

const round = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

const marginFor = (qty, price, product) =>
  round(product === "MIS" ? (qty * price) / MIS_LEVERAGE : qty * price);

/**
 * Apply a fill to the cash balance and the existing book entry (holding for
 * CNC, position for MIS). Returns the new cash and entry (null once closed).
 */
function applyTrade(cash, entry, { qty, price, mode, product }) {
  const heldQty = entry ? entry.qty : 0;
  const heldAvg = entry ? entry.avg : 0;

  if (mode === "BUY") {
    const cost = marginFor(qty, price, product);
    if (cost > cash) throw new Error(`Insufficient funds: need ₹${cost.toFixed(2)}`);
    const newQty = heldQty + qty;
    return {
      cash: round(cash - cost),
      entry: { qty: newQty, avg: (heldQty * heldAvg + qty * price) / newQty },
    };
  }

  if (qty > heldQty) {
    throw new Error(`Only ${heldQty} shares available to sell in ${product}`);
  }
  // CNC releases the sale value; MIS releases the blocked margin plus P&L.
  const released =
    product === "MIS"
      ? marginFor(qty, heldAvg, product) + (price - heldAvg) * qty
      : price * qty;
  const left = heldQty - qty;
  return {
    cash: round(cash + released),
    entry: left ? { qty: left, avg: heldAvg } : null,
  };
}

const isFillable = ({ mode, price }, ltp) =>
  mode === "BUY" ? ltp <= price : ltp >= price;

module.exports = { applyTrade, isFillable, marginFor, round, MIS_LEVERAGE };
