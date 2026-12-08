import React from 'react';

function Createticket() {
    return ( 
    <div className ="container mt-5"> 
    {/* First part */}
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

        {/* Second part */}
        <div className = "row" id ="SupportTicket">
            
            <div className = "col-4 mt-5">
                <h5 className="mb-4"><i class="fa fa-credit-card" aria-hidden="true"></i> Funds</h5>
                <ul className="mb-5">
                    <p><a href="#">Adding Funds</a></p>
                    <p><a href="#">Withdrawing Funds</a></p>
                    <p><a href="#">eMandates</a></p>
                    <p><a href="#">Adding bank Accounts</a></p>
                </ul>
            </div>
            <div className = "col-4 mt-5">
                <h5 className="mb-4"><i class="fa fa-circle-o-notch" aria-hidden="true"></i> Console</h5>
                <ul className="mb-5">
                    <p><a href="#">Report</a></p>
                    <p><a href="#">Ledger</a></p>
                    <p><a href="#">Portfolio</a></p>
                    <p><a href="#">60 Days Challenge</a></p>
                    <p><a href="#">IPO</a></p>
                    <p><a href="#">Referral Program</a></p>
                </ul>
            </div>
            <div className = "col-4 mt-5">
                <h5 className="mb-4"><i class="fa fa-circle-thin" aria-hidden="true"></i> coin</h5>
                <ul className="mb-5">
                    <p><a href="#">Understanding Mutual Funds</a></p>
                    <p><a href="#">About Coins</a></p>
                    <p><a href="#">Buying and Selling through Coin</a></p>
                    <p><a href="#">Managing your Portfolio</a></p>
                    <p><a href="#">Coin App</a></p>
                    <p><a href="#">Moving to Coin</a></p>
                </ul>
            </div>
        </div>
    </div>
 );
}

export default Createticket;