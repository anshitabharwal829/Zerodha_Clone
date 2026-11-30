import React from "react";
import { Link } from "react-router-dom";

function OpenAccount() {
    return (
        <div className="container text-center my-5">
            <h2 className="fs-3">Open a demo account</h2>
            <p className="text-muted">Practise with ₹1,00,000 of virtual money on simulated markets.</p>
            <Link to="/signup" className="btn btn-primary px-5 py-2">Sign up for free</Link>
        </div>
    );
}

export default OpenAccount;
