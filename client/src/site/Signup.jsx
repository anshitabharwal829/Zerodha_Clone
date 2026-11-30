import React, { useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../data/api";

function Signup() {
    const [form, setForm] = useState({ name: "", email: "" });
    const [status, setStatus] = useState({ done: false, error: "" });

    const submit = async (e) => {
        e.preventDefault();
        try {
            await api("/signup", "POST", form);
            setStatus({ done: true, error: "" });
        } catch (err) {
            setStatus({ done: false, error: err.message });
        }
    };

    return (
        <div className="container py-5" style={{ maxWidth: 460 }}>
            <h1 className="fs-3">Signup</h1>
            <p className="text-muted">Demo only: no password or documents needed.</p>
            {status.done ? (
                <div className="alert alert-success">
                    Thanks, {form.name}! <Link to="/dashboard">Open your dashboard</Link>
                </div>
            ) : (
                <form onSubmit={submit} className="d-flex flex-column gap-3">
                    <input className="form-control" placeholder="Full name" aria-label="Full name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    <input className="form-control" type="email" placeholder="Email" aria-label="Email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                    {status.error && <div className="alert alert-danger mb-0">{status.error}</div>}
                    <button className="btn btn-primary">Create demo account</button>
                </form>
            )}
        </div>
    );
}

export default Signup;
