import React from 'react';

function Createticket() {
    return ( 
    <div className ="container mt-5">
        <div className = "row" id ="SupportTicket">
            <h2>To create a ticket, select a relevent topic</h2>
            <div className = "col-4 mt-5">
                <h5 className="mb-4"><i class="fa fa-plus-circle" aria-hidden="true"></i> Account Opening</h5>
                <ul className="mb-5">
                    <p><a href="#">Online Account Opening</a></p>
                    <p><a href="#">Offline Account Opening</a></p>
                    <p><a href="#">Company, Partnership and Huf Account <br></br> Opening</a></p>
                    <p><a href="#">NRI Account opening</a></p>
                    <p><a href="#">Charges at Zerodha</a></p>
                    <p><a href="#">Zerodha IDFC FIRST Bank 3-in-1 Account</a></p>
                </ul>
            </div>
            <div className = "col-4 mt-5">
                <h5 className="mb-4"><i class="fa fa-user" aria-hidden="true"></i> Your Zerodha Account</h5>
                <ul className="mb-5">
                    <p><a href="#">Online Account Opening</a></p>
                    <p><a href="#">Offline Account Opening</a></p>
                    <p><a href="#">Company, Partnership and Huf Account <br></br> Opening</a></p>
                    <p><a href="#">NRI Account opening</a></p>
                    <p><a href="#">Charges at Zerodha</a></p>
                    <p><a href="#">Zerodha IDFC FIRST Bank 3-in-1 Account</a></p>
                </ul>
            </div>
            <div className = "col-4 mt-5">
                <h5 className="mb-4"><i class="fa fa-bar-chart" aria-hidden="true"></i> Your Zerodha Account</h5>
                <ul className="mb-5">
                    <p><a href="#">Online Account Opening</a></p>
                    <p><a href="#">Offline Account Opening</a></p>
                    <p><a href="#">Company, Partnership and Huf Account <br></br> Opening</a></p>
                    <p><a href="#">NRI Account opening</a></p>
                    <p><a href="#">Charges at Zerodha</a></p>
                    <p><a href="#">Zerodha IDFC FIRST Bank 3-in-1 Account</a></p>
                </ul>
            </div>
        </div>
    </div>
 );
}

export default Createticket;