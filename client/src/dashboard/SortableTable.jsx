import React, { useState } from "react";

/** columns: { key, label, render?(row), className?(row) } */
const SortableTable = ({ columns, rows, rowKey }) => {
  const [sort, setSort] = useState(null);
  const sorted = sort
    ? [...rows].sort((a, b) => {
        const x = a[sort.key];
        const y = b[sort.key];
        return (typeof x === "string" ? x.localeCompare(y) : x - y) * sort.dir;
      })
    : rows;

  return (
    <div className="order-table">
      <table>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key} aria-sort={sort?.key === c.key ? (sort.dir > 0 ? "ascending" : "descending") : "none"}>
                {c.label && (
                  <button onClick={() => setSort({ key: c.key, dir: sort?.key === c.key ? -sort.dir : 1 })}>
                    {c.label}{sort?.key === c.key ? (sort.dir > 0 ? " ▲" : " ▼") : ""}
                  </button>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row) => (
            <tr key={row[rowKey]}>
              {columns.map((c) => (
                <td key={c.key} className={c.className?.(row)}>{c.render ? c.render(row) : row[c.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SortableTable;
