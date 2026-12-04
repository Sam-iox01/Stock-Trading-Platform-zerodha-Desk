import React from 'react';

function RightSec({imageURL, productName, productDescription,
     tryDemo, learnMore, googlePlay, appStore}) {
    return ( <div className="container">
        <div className="row">
            <div className = "col-6 p-5 mt-5">
                <h1>{productName}</h1>
                <p>{productDescription}</p>
                <div>
                    <a href={tryDemo}>Trydemo</a>
                    <a href={learnMore} style={{ marginLeft: '50px' }}>Learn more</a>
                </div>
                <div className='mt-3'>
                    <a href={googlePlay}><img src="media/images/googlePlayBadge.svg"/></a>
                    <a href={appStore} style={{ marginLeft: '50px' }}><img src ="media/images/googlePlaybadge.svg"/></a>
                </div>
            </div>
            <div className = "col-6 p-5">
                <img src={imageURL} />
            </div>

        </div>
    </div> );
}

export default RightSec;