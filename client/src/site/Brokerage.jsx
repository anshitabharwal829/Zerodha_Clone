import React from 'react';
import ChargesCalculator from '../data/ChargesCalculator';

const NOTES = [
    "Call & Trade and RMS auto-squareoff: Additional charges of Rs.50 + GST per order.",
    "Digital contract notes will be sent via e-mail.",
    "Physical copies of contract notes, if required, shall be charged Rs. 20 per contract note. Courier charges apply.",
    "For NRI account (non-PIS), 0.5% or Rs. 100 per executed order whichever is lower, will be charged as a transaction charge.",
    "For NRI account (PIS), 0.5% or Rs. 200 per executed order for equity (whichever is lower).",
    "If the account is in debit balance, any order placed will be charged Rs.40 per executed order.",
];

function Brokerage() {
    return (
        <div className='container border-top pt-5'>
            <div className='row g-5'>
                <div className='col-lg-6'>
                    <h3 className='fs-5'>Brokerage calculator</h3>
                    <ChargesCalculator />
                </div>
                <div className='col-lg-6'>
                    <h3 className='fs-5'>Charges explained</h3>
                    <ul className='text-muted small lh-lg'>
                        {NOTES.map((note) => <li key={note}>{note}</li>)}
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default Brokerage;
