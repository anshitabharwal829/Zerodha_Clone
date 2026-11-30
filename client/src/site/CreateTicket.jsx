import React, { useEffect, useState } from "react";
import { api } from "../data/api";
import { TOPICS } from "./topics";

const EMPTY = { topic: "", subject: "", description: "" };

function CreateTicket({ query }) {
    const [form, setForm] = useState(EMPTY);
    const [tickets, setTickets] = useState([]);
    const [message, setMessage] = useState(null);

    const load = () => api("/tickets").then(setTickets).catch((err) => setMessage({ error: true, text: err.message }));
    useEffect(() => { load(); }, []);

    const term = query.trim().toLowerCase();
    const matches = TOPICS.map((t) => ({
        ...t,
        items: t.title.toLowerCase().includes(term) ? t.items : t.items.filter((i) => i.toLowerCase().includes(term)),
    })).filter((t) => t.items.length);

    const pick = (topic) => {
        setForm((f) => ({ ...f, topic }));
        setMessage(null);
        document.getElementById("ticket-form").scrollIntoView({ behavior: "smooth" });
    };

    const submit = async (e) => {
        e.preventDefault();
        try {
            await api("/tickets", "POST", form);
            setForm(EMPTY);
            setMessage({ text: "Ticket created." });
            load();
        } catch (err) {
            setMessage({ error: true, text: err.message });
        }
    };

    return (
        <div className="container py-5">
            <h2 className="fs-3 mb-4">To create a ticket, select a relevant topic. <i className="fa-regular fa-face-smile-beam"></i></h2>
            <div className="row g-4">
                {matches.map((t) => (
                    <div className="col-md-4" key={t.title}>
                        <div className="card h-100 lift p-3">
                            <h4 className="fs-5"><i className={`${t.icon} me-2`}></i>{t.title}</h4>
                            {t.items.map((item) => (
                                <button key={item} className="btn btn-link text-start text-decoration-none p-1" onClick={() => pick(`${t.title}: ${item}`)}>
                                    {item}
                                </button>
                            ))}
                        </div>
                    </div>
                ))}
                {!matches.length && <p className="text-muted">No topics match “{query}”.</p>}
            </div>

            <form id="ticket-form" onSubmit={submit} className="card p-4 mt-5 d-flex flex-column gap-3">
                <h3 className="fs-5 mb-0">New ticket</h3>
                <input className="form-control" placeholder="Topic (pick one above or type)" aria-label="Topic" required maxLength="100" value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })} />
                <input className="form-control" placeholder="Subject" aria-label="Subject" required maxLength="150" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
                <textarea className="form-control" rows="3" placeholder="Describe the issue" aria-label="Description" required maxLength="2000" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
                {message && <div className={`alert mb-0 ${message.error ? "alert-danger" : "alert-success"}`}>{message.text}</div>}
                <button className="btn btn-primary align-self-start">Submit ticket</button>
            </form>

            <h3 id="tickets" className="fs-5 mt-5">My Tickets ({tickets.length})</h3>
            <ul className="list-group">
                {tickets.map((t) => (
                    <li className="list-group-item" key={t._id}>
                        <div className="d-flex justify-content-between"><strong>{t.subject}</strong><span className="badge text-bg-warning">{t.status}</span></div>
                        <small className="text-muted">{t.topic} · {new Date(t.createdAt).toLocaleString("en-IN")}</small>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default CreateTicket;
