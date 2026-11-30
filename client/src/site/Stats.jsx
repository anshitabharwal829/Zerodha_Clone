import React from 'react';

function Stats() {
    return (
        <div className='container p-3'>
            <div className='row p-5' >
                <div className='col-6 p-5'>
                    <h1 className='fs-2 mb-5'>Rely with assurance </h1>
                    <h3 className='fs-4'>Customer at heart</h3>
                    <p className='text-muted'>With ₹3.5+ lakh crore in equity investments, over 1.3 million customers place their trust in Zerodha. Empowering millions to invest smarter, with trust and transparency at every step.</p>

                    <h3 className='fs-4'>No spam or gimmicks</h3>
                    <p className='text-muted'>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. </p>

                    <h3 className='fs-4'>The Zerodha universe</h3>
                    <p className='text-muted'>Not just an app, but a whole ecosystem. Our investment in 30+ fintech startups offer you tailored services specific to your needs. </p>

                    <h3 className='fs-4' >Do better with money</h3>
                    <p className='text-muted'>With initiatives like Nudge and Kill Switch, we don’t just facilitate transactions, but actively help you do better with money.</p>
                </div>
                <div className='col-6 p-5'>
                    <img src='/media/images/ecosystem.svg' alt='' style={{ width: "90%" }} />

                    <div className='text-center'>
                        <a className='mx-5' style={{ textDecoration: "none" }}>Explore our products <i className="fa fa-long-arrow-right" aria-hidden="true" ></i></a>

                        <a style={{ textDecoration: "none" }}> Try Kite demo <i className="fa fa-long-arrow-right" aria-hidden="true" ></i></a>
                    </div>


                </div>
            </div>
        </div>
    );
}

export default Stats;