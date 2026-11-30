const money = new Intl.NumberFormat("en-IN", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export const fmt = (n) => money.format(n);
export const signed = (n) => `${n > 0 ? "+" : ""}${fmt(n)}`;
export const tone = (n) => (n >= 0 ? "profit" : "loss");

/** Join holdings/positions with live quotes. */
export function value(book, quotes) {
  const rows = book.map((item) => {
    const q = quotes[item.name];
    const invested = item.qty * item.avg;
    const current = item.qty * q.price;
    const pnl = current - invested;
    return {
      ...item,
      ltp: q.price,
      invested,
      current,
      pnl,
      net: (pnl / invested) * 100,
      day: q.percent,
      dayPnl: item.qty * q.change,
    };
  });
  const sum = (key) => rows.reduce((total, row) => total + row[key], 0);
  const invested = sum("invested");
  const pnl = sum("pnl");
  return {
    rows,
    invested,
    current: sum("current"),
    pnl,
    dayPnl: sum("dayPnl"),
    percent: invested ? (pnl / invested) * 100 : 0,
  };
}

export function downloadCsv(filename, headers, rows) {
  // Prefix formula-like text so spreadsheets don't execute it.
  const cell = (v) => {
    let s = String(v ?? "");
    if (typeof v === "string" && /^[=+\-@]/.test(s)) s = `'${s}`;
    return `"${s.replaceAll('"', '""')}"`;
  };
  const csv = [headers, ...rows].map((r) => r.map(cell).join(",")).join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: filename });
  a.click();
  URL.revokeObjectURL(url);
}
