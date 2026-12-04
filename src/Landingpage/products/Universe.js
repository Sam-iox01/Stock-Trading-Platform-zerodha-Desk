import React from 'react';

function Universe() {
    return ( <div className="container text-center mt-4">
        <div className="row  mt-5">
            <h1>The Zerodha Universe</h1>
            <p className = "mb-5">Extend your trading and investment expierence even further with our partner platforms</p>
            <div className = "col-4 text-center mt-5 mb-5">
                <img src="media/images/smallcaseLogo.png" style={{ width: '200px', }} />
                <p className = "text-muted ">Thematic investment platform</p>
                <img src="media/images/zerodhaFundhouse.png"  style={{ width: '200px', }} className = "mt-5" />
                <p className = "text-muted ">Asset management</p>
            </div>
            <div className = "col-4 text-center mt-5 mb-5">
                <img src = "media/images/streakLogo.png" style={{ width: '150px', }}></img>
                <p className = "text-muted ">Algo & Strategy platform</p>
                <img src= "media/images/goldenpiLogo.png" style={{ width: '200px', }} className = "mt-5"></img>
                <p className = "text-muted ">Bonds trading platform</p>
            </div>
            <div className = "col-4 text-center mt-5 mb-5">
                <img src = "media/images/sensibullLogo.svg" style={{ width: '150px', }}></img>
                <p className = "text-muted ">Options trading platform</p>
                <img src = "media/images/dittoLogo.png" style={{ width: '120px', }} className = "mt-5"></img>
                <p className = "text-muted ">Investment research platform</p>
            </div>
        </div>
    </div> );
}

export default Universe;