import React from "react";

function Brokerage() {
  return (
    <div className="container border-bottom ">
      <div className="row text-center mt-5 mb-5">
        <div className="col-4">
          <img src="media/images/pricing0.svg" />
          <h2>Free equality delivery</h2>
          <p className="text-muted mt-4">
            All equity delivery investments (NSE, BSE), are absolutely free - 2
            0 brokerage.
          </p>
        </div>
        <div className="col-4">
          <img src="media/images/intradayTrades.svg" />
          <h2> Intraday and F&O trades</h2>
          <p className="text-muted mt-4">
            Flat Rs. 20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity trades.
          </p>
        </div>
        <div className="col-4 mb-5">
          <img src="media/images/pricing0.svg" />
          <h2>Free equality delivery</h2>
          <p className="text-muted mt-4">
            All equity delivery investments (NSE, BSE), are absolutely free - 2
            0 brokerage.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Brokerage;
