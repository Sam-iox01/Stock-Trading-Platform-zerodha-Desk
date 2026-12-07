import React from "react";

function Hero() {
  return (
    <section className="container-fluid" id="support-hero">
      <div className="p-5 " id="supportWrapper">
        <h3>Support</h3>
        <a href="#" style={{ color: "white" }}>
          Track Ticket
        </a>
      </div>
      <div className=" row p-5 mx-5">
        <div className="col-5 ">
          <h1 className = 'fs-3'>Search for an answer or browse help topics to create a ticket</h1>
          <input
            type="text"
            placeholder="Eg : how do i active F&O, why is my order getting rejected..."
            className="form-control mt-5 mb-3 p-3"
          />
          <a href='#' style={{ color: "white" }}>
            Track account opening
          </a>&nbsp;&nbsp;
          <a href='#' style={{ color: "white" }}>
            Track segment activation
          </a>&nbsp;&nbsp;
          <a href='#' style={{ color: "white" }}>
            Intraday margins
          </a>&nbsp;&nbsp;
          <a href='#' style={{ color: "white" }}>
            Kite user manual
          </a>
        </div>
        <div className="col-2 "></div>
        <div className="col-5 ">
          <h1 className="fs-3">Featured</h1>
          <ol>
            <li><a href='#' style={{ color: "white" }}>
            Current Takeovers and Delisting - january 2024
          </a></li>
            <li><a href='#' style={{ color: "white" }}>
            Latest intraday leverages - MIS & CO
          </a></li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Hero;
