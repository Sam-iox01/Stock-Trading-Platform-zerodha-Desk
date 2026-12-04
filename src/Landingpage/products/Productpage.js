import React from "react";
import Hero from "./Hero";
import RightSec from "./RightSec";
import LeftSec from "./LeftSec";
import Universe from "./Universe";

function Productpage() {
  return (
    <div>
      <Hero />
      <LeftSec
        imageURL="media/images/Kite.png"
        productName="Kite"
        productDescription="lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        tryDemo=""
        learnMore=""
        googlePlay=""
        appStore=""
      />
      <RightSec 
      imageURL="media/images/Kite.png"
        productName="Console"
        productDescription="the central dashboard for your Zerodha account. Gain
        insights into your trades and investments, and manage your account with ease."
        tryDemo=""
        learnMore=""
        googlePlay=""
        appStore=""/>
        <LeftSec
        imageURL="media/images/Coin.png"
        productName="Coin"
        productDescription="An easy ,collection of stock market lessons with in-depth coverage
        and illustration . Content is broken doen dwoen into bite-size cards to help you on the go."
        tryDemo=""
        learnMore=""
        googlePlay=""
        appStore=""
      />
      
      <RightSec 
      imageURL="media/images/Kiteconnect.png"
        productName="Kite Connect API"
        productDescription="Build powerful trading platforms and experiences with 
        our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
        tryDemo=""
        learnMore=""
        googlePlay=""
        appStore=""/>
      <LeftSec
        imageURL="media/images/varsity.png"
        productName="Varsity Mobile"
        productDescription="An easy ,collection of stock market lessons with in-depth coverage
        and illustration . Content is broken doen dwoen into bite-size cards to help you on the go."
        tryDemo=""
        learnMore=""
        googlePlay=""
        appStore=""
      />
      <p className="text-center mb-5">Wnat to know more about our technology stack? Check out the Zerodha.tech</p>   
      <Universe />
    </div>
  );
}

export default Productpage;
