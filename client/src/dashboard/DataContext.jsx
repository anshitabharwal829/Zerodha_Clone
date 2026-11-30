import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { api } from "../data/api";
import { fmt } from "../data/format";

const DataContext = createContext(null);
export const useData = () => useContext(DataContext);

const POLL_MS = 2000;

export const DataProvider = ({ children }) => {
  const [state, setState] = useState(null);
  const [offline, setOffline] = useState(false);
  const [toasts, setToasts] = useState([]);
  const seen = useRef(null); // last known order/alert statuses
  const latest = useRef(0);

  const notify = useCallback((message, kind = "info") => {
    const id = crypto.randomUUID();
    setToasts((list) => [...list.slice(-3), { id, message, kind }]);
    setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), 4500);
  }, []);

  const refresh = useCallback(async () => {
    const request = ++latest.current;
    try {
      const next = await api("/state");
      if (request !== latest.current) return; // a newer request superseded this one
      const previous = seen.current;
      if (previous) {
        next.orders
          .filter((o) => previous.pending.has(o._id) && o.status !== "PENDING" && o.status !== "CANCELLED")
          .forEach((o) =>
            o.status === "COMPLETE"
              ? notify(`Limit ${o.mode} ${o.name} filled at ₹${fmt(o.price)}`, "success")
              : notify(`${o.name} order rejected: ${o.reason}`, "error")
          );
        next.alerts
          .filter((a) => previous.waiting.has(a._id) && a.triggeredAt)
          .forEach((a) => notify(`Alert: ${a.name} went ${a.direction.toLowerCase()} ₹${fmt(a.target)}`, "alert"));
      }
      seen.current = {
        pending: new Set(next.orders.filter((o) => o.status === "PENDING").map((o) => o._id)),
        waiting: new Set(next.alerts.filter((a) => !a.triggeredAt).map((a) => a._id)),
      };
      setState(next);
      setOffline(false);
    } catch {
      setOffline(true);
    }
  }, [notify]);

  useEffect(() => {
    let timer;
    let stopped = false;
    const loop = async () => {
      await refresh();
      if (!stopped) timer = setTimeout(loop, POLL_MS);
    };
    loop();
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [refresh]);

  /** Run a write, toast the outcome, refresh. Resolves true on success. */
  const act = useCallback(
    async (request, success) => {
      try {
        const result = await request();
        if (success) notify(typeof success === "function" ? success(result) : success, "success");
        await refresh();
        return true;
      } catch (err) {
        notify(err.message, "error");
        await refresh();
        return false;
      }
    },
    [notify, refresh]
  );

  const quotes = useMemo(
    () => Object.fromEntries((state?.stocks ?? []).map((s) => [s.name, s])),
    [state]
  );

  return (
    <DataContext.Provider value={{ state, quotes, offline, act, notify }}>
      {children}
      <div className="toasts" role="status">
        {toasts.map((t) => (
          <div key={t.id} className={`toast-item ${t.kind}`}>{t.message}</div>
        ))}
      </div>
    </DataContext.Provider>
  );
};
