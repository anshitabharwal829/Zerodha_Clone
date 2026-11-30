// Illustrative equity charge estimate for one buy + one sell. Rates change;
// check the exchange/broker schedule before relying on them.
export function charges({ buy, sell, qty, intraday }) {
  const buyValue = buy * qty;
  const sellValue = sell * qty;
  const turnover = buyValue + sellValue;
  const leg = (v) => (intraday && v > 0 ? Math.min(20, v * 0.0003) : 0);

  const brokerage = leg(buyValue) + leg(sellValue);
  const stt = intraday ? sellValue * 0.00025 : turnover * 0.001;
  const exchange = turnover * 0.0000297;
  const sebi = turnover * 0.000001;
  const stamp = buyValue * (intraday ? 0.00003 : 0.00015);
  const gst = (brokerage + exchange + sebi) * 0.18;
  const total = brokerage + stt + exchange + sebi + stamp + gst;
  const gross = sellValue - buyValue;

  return { turnover, brokerage, stt, exchange, sebi, stamp, gst, total, gross, net: gross - total };
}
