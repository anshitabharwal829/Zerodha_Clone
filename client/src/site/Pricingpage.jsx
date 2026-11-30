import React from 'react';
import PageHero from './PageHero';
import Brokerage from './Brokerage';
import Pricing from './Pricing';
import OpenAccount from './OpenAccount';

function PricingPage() {
    return (
        <div>
            <PageHero title="Pricing" subtitle="Free equity delivery and flat ₹20 for intraday and F&amp;O." />
            <Pricing />
            <OpenAccount />
            <Brokerage />
        </div>
    );
}

export default PricingPage;