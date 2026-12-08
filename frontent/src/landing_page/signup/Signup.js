import React from "react";

function Signup() {
  return (
    <div className="container signup-section">

      <div className="text-center signup-heading">
        <h1>Explore our demo trading platform</h1>
        <p>
          Learn investing and trading with virtual money.
        </p>
      </div>

      <div className="row align-items-center">

        <div className="col-12 col-md-6">
          <img
            src="/media/signup.png"
            alt="Trading platform preview"
            className="signup-image"
          />
        </div>

        <div className="col-12 col-md-6">
          <div className="signup-form">

            <h2>Get started</h2>
            <p>Educational Zerodha Clone — Demo account</p>

            <a
              href="https://zerodha-dashboard-yhct.onrender.com"
              className="btn btn-primary signup-submit"
            >
              Open Trading Dashboard
            </a>

            <p className="signup-note">
              No real money or personal banking details required.
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Signup;