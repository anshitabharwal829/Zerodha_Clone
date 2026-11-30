import React from 'react';
import { Link } from 'react-router-dom';

function Pricing() {
    return ( 
        <div className='container '>
            <div className='row'>
                <div className='col-4'>
                    <h1 className='mb-3 fs-2'> Unmatched Rates</h1>
                    <p>We pioneered the concept of discount broking and brought true price transparency to India’s investing landscape — offering flat fees with absolutely no hidden charges, so you always know
                    exactly what you're paying for.</p>
                    <Link to='/pricing' style={{textDecoration:"none"}}> See Pricing <i className="fa fa-long-arrow-right" aria-hidden="true" ></i></Link>
                </div>
                <div className='col-2'>

                </div>
                <div className='col-6 mb-5'>
                    <div className='row g-3 text-center'>
                        {[["₹0", "Free equity delivery and direct mutual funds", "fa-piggy-bank", "#00b894"], ["₹20", "Intraday and F&O, per executed order", "fa-bolt", "#f47230"]].map(([price, label, icon, color]) => (
                            <div className='col-sm-6' key={price}>
                                <div className='card h-100 p-4 lift price-card' style={{ borderTopColor: color }}>
                                    <i className={`fa-solid ${icon} fs-2 mb-3`} style={{ color }}></i>
                                    <h2 className='display-5 fw-semibold'>{price}</h2>
                                    <p className='text-muted mb-0'>{label}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Pricing;