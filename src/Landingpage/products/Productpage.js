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
      <LeftSec
        imageURL="media/images/coin.png"
        productName="Coin"
        productDescription="Nuy direcct funds Online, commision-free, deliverd directly to 
        your demat account. Invest in IPOs, ETFs, and more."
        tryDemo=""
        learnMore=""
        googlePlay=""
        appStore=""
      />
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
      <RightSec />
      <Universe />
    </div>
  );
}

export default Productpage;
