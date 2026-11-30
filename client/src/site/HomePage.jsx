import React from 'react';
import PageHero from './PageHero';
import Ticker from './Ticker';
import Features from './Features';
import Awards from './Awards';
import Stats from './Stats';
import Pricing from './Pricing';
import Education from './Education';
import OpenAccount from './OpenAccount';


function HomePage() {
    return (
        <div>
           
            <Ticker />
            <PageHero image title="Invest in everything" subtitle="Online platform to invest in stocks, derivatives, mutual funds and more." />
            <Features />
            <Awards />
            <Stats />
            <Pricing />
            <Education />
            <OpenAccount />
         
        </div>
    );
}

export default HomePage;