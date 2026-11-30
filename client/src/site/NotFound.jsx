import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
    return (
        <div className="container text-center py-5">
            <h1 className="display-4">404</h1>
            <p className="text-muted">We couldn’t find the page you were looking for.</p>
            <Link to="/" className="btn btn-primary">Go home</Link>
        </div>
    );
}

export default NotFound;
