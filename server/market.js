// Simulated market: a mean-reverting random walk. Not real quotes.
const { round } = require("./engine");

const BASE = {
  INFY: 1555.45, ONGC: 116.8, TCS: 3194.8, KPITTECH: 266.45, QUICKHEAL: 308.55,
  WIPRO: 577.75, "M&M": 779.8, RELIANCE: 2112.4, HUL: 2417.4, HDFCBANK: 1522.35,
  SBIN: 430.2, ITC: 207.9, BHARTIARTL: 541.15, TATAPOWER: 124.15, ASIANPAINT: 3345.0,
  ICICIBANK: 962.3, MARUTI: 9850.5, SUNPHARMA: 1120.6, AXISBANK: 980.1, LT: 2750.9,
};
const INDEX_BASE = { "NIFTY 50": 19650.25, SENSEX: 66120.4 };
const HISTORY = 90;

const quotes = new Map();

const step = (price, anchor, vol) =>
  round(price * (1 + (Math.random() - 0.5) * vol + ((anchor - price) / anchor) * 0.01));

function add(name, close, vol) {
  const open = step(close, close, 0.02);
  const q = { name, close, vol, price: open, history: [open] };
  quotes.set(name, q);
  for (let i = 1; i < HISTORY; i++) move(q);
}

function move(q) {
  q.price = step(q.price, q.close, q.vol);
  q.history.push(q.price);
  if (q.history.length > HISTORY) q.history.shift();
}

Object.entries(BASE).forEach(([n, p]) => add(n, p, 0.004));
Object.entries(INDEX_BASE).forEach(([n, p]) => add(n, p, 0.001));

const SPARK = 45;

const view = ({ name, price, close, history }) => ({
  name,
  price,
  close,
  change: round(price - close),
  percent: round(((price - close) / close) * 100),
  spark: history.slice(-SPARK),
});

module.exports = {
  tick: () => quotes.forEach(move),
  has: (name) => Object.hasOwn(BASE, name),
  price: (name) => quotes.get(name).price,
  history: (name) => quotes.get(name).history,
  stocks: () => Object.keys(BASE).map((n) => view(quotes.get(n))),
  indices: () => Object.keys(INDEX_BASE).map((n) => view(quotes.get(n))),
};
