import React from 'react';

import PageHero from './PageHero';
import LeftSection from './LeftSection';
import RightSection from './RightSection';
import Universe from './Universe';


function ProductPage() {
    return (
        <div>
            <PageHero title="Technology" subtitle="Sleek, modern and intuitive trading platforms." />
            <LeftSection
                imageURL="/media/images/kite.svg"
                productName="Kite"
                productDescription="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
                tryDemo=""
                learnMore=""
                googlePlay=""
                appStore="" />
            <RightSection
                imageURL="/media/images/varsity.svg"
                productName="Console"
                productDescription="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
                learnMore="" />
            <LeftSection
                imageURL="/media/images/coin.svg"
                productName="Coin"
                productDescription="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."
                tryDemo=""
                learnMore=""
                googlePlay=""
                appStore="" />
            <RightSection imageURL="/media/images/kiteconnect.svg"
                productName="Kite Connect API"
                productDescription="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
                learnMore="" />
            <LeftSection
                imageURL="/media/images/console.svg"
                productName="Varsity Mobile"
                productDescription="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
                tryDemo=""
                learnMore=""
                googlePlay=""
                appStore="" />
            <h3 className='text-center mb-5 text-muted'>Want to know more about our technology stack? Check out the <a style={{textDecoration:"none"}}>Zerodha.tech</a> blog.</h3>
            <Universe />
        </div>
    );
}

export default ProductPage;