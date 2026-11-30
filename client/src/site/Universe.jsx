import React from "react";
import { Link } from "react-router-dom";

function Universe({ imageURL, productName, productDescription, learnMore }) {
    return (
        <div className="container mb-5 ">
            &nbsp;
            &nbsp;
            <div className="row text-center ">
                <h1 className="mb-5">The Zerodha Universe</h1>
                <p>Extend your trading and investment experience even further with our partner platforms</p>

                <div className="col-4 p-3 mt-5">
                    <img src="/media/images/smallcaseLogo.svg" />
                    <p className="text-small text-muted">Thematic investing platform
                        that helps you invest in diversified
                        baskets of stocks on ETFs. </p>
                </div>
                <div className="col-4 p-3 mt-5">
                    <img src="/media/images/streakLogo.svg" style={{ width: "40%" }} />
                    <p className="text-small text-muted mt-2.5">Systematic trading platform
                        that allows you to create and backtest
                        strategies without coding. </p>

                </div>
                <div className="col-4 p-4 mt-5">
                    <img src="/media/images/sensibullLogo.svg" style={{ width: "40%" }} className="mb-2" />
                    <p className="text-small text-muted mt-2.5"> Options trading platform that lets you
                        create strategies, analyze positions, and examine
                        data points like open interest, FII/DII, and more.
                    </p>
                </div>


                <div className="col-4 p-3 mt-5">
                    <img src="/media/images/zerodhaFundhouse.svg" style={{ width: "45%" }} />
                    <p className="text-small text-muted mt-2.5">Our asset management venture
                        that is creating simple and transparent index
                        funds to help you save for your goals.
                    </p>
                </div>
                <div className="col-4 p-3 mt-5">
                    <img src="/media/images/goldenpiLogo.svg" />
                    <p className="text-small text-muted mt-3">Investment research platform
                        that offers detailed insights on stocks,
                        sectors, supply chains, and more.
                    </p>

                </div>
                <div className="col-4 p-3 mt-5">
                    <img src="/media/images/dittologo.svg" style={{ width: "27%" }} />
                    <p className="text-small text-muted mt-2"> Personalized advice on life
                        and health insurance. No spam
                        and no mis-selling.</p>

                </div>
                <Link to="/signup" className="p-2 btn btn-primary fs-5 mb-5 mt-5" style={{ width: "fit-content", margin: "0 auto" }}>Sign up now</Link>
            </div>
        </div>
    )
}

export default Universe;