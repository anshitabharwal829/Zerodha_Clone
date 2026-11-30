# 📈 Zerodha-Inspired Trading Platform (Full-Stack Clone)

A stock trading platform inspired by [Zerodha](https://zerodha.com), built using **React.js** for the frontend and **Node.js + Express.js** for the backend. This full-stack project simulates key brokerage features such as product browsing, user signup, pricing details, and customer support.

---

## 🔧 Tech Stack

| Layer       | Technologies                      |
|-------------|-----------------------------------|
| Frontend    | React.js, React Router, CSS       |
| Backend     | Node.js, Express.js               |
| Database    | MongoDB                           |

---

## 🚀 Features

**Website:** Home, About, Product, Pricing (with brokerage calculator), Support (topic search and tickets), Signup, 404.

**Trading dashboard** (`/dashboard`):
- Simulated live prices, refreshed every 2 seconds
- Watchlist with search, add/remove, sorting and keyboard shortcuts (B, S, A)
- Buy and sell, market and limit orders, delivery (CNC) and intraday (MIS, 5× margin)
- Orders with filters, cancel and CSV export
- Holdings and positions with live P&L, charts and quick exit
- Add/withdraw virtual funds with transaction history
- Price chart per stock, price alerts, dark mode, mobile layout

This is an educational project, not affiliated with Zerodha. Prices are random, money is virtual, there is no login, and there is a single shared demo account. Images are placeholders. Do not expose it to a network.

---

## ▶️ Run locally

Needs Node.js 20+ and MongoDB.

```bash
npm run setup   # install server and client dependencies
npm run db      # start MongoDB with data in .data/ (skip if you already run it on 27017)
npm run dev     # in a second terminal: API on :3002, web app on :5173
```

Open http://localhost:5173. Set `MONGO_URL` or `PORT` to override the defaults (changing `PORT` also needs the proxy in `client/vite.config.js` updated).

For a single-server build: `npm run build && npm start`, then open http://localhost:3002.

Tests: `npm test`

## 📁 Layout

- `client/` React + Vite (`src/site` website, `src/dashboard` trading app)
- `server/` Express + Mongoose (`engine.js` order maths, `market.js` price simulator)
