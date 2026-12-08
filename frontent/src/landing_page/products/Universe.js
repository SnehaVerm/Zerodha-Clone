import React from "react";
import { Link } from "react-router-dom";

function Universe() {
  return (
    <div className="container universe-section mt-5 mb-5">
      <div className="row text-center justify-content-center">

        <h1 className="mb-3">The Zerodha Universe</h1>

        <p className="text-muted">
          Extend your trading and investment experience even further
          with our partner platforms.
        </p>

        <div className="col-12 col-md-6 col-lg-4 p-4 mt-4">
          <img
            src="/media/zerodhaFundhouse.png"
            alt="Zerodha Fund House"
            className="universe-logo"
          />
          <p className="universe-text">
            Our asset management venture that is creating simple
            and transparent index funds to help you save for your goals.
          </p>
        </div>

        <div className="col-12 col-md-6 col-lg-4 p-4 mt-4">
          <img
            src="/media/sensibullLogo.svg"
            alt="Sensibull"
            className="universe-logo"
          />
          <p className="universe-text">
            Options trading platform that lets you create strategies,
            analyze positions, and examine data points like open
            interest, FII/DII, and more.
          </p>
        </div>

        <div className="col-12 col-md-6 col-lg-4 p-4 mt-4">
          <img
            src="/media/streakLogo.png"
            alt="Streak"
            className="universe-logo"
          />
          <p className="universe-text">
            Systematic trading platform that allows you to create
            and backtest strategies without coding.
          </p>
        </div>

        <div className="col-12 col-md-6 col-lg-4 p-4 mt-4">
          <img
            src="/media/smallcaseLogo.png"
            alt="Smallcase"
            className="universe-logo"
          />
          <p className="universe-text">
            Thematic investing platform that helps you invest in
            diversified baskets of stocks or ETFs.
          </p>
        </div>

        <div className="col-12 col-md-6 col-lg-4 p-4 mt-4">
          <img
            src="/media/tijori.svg"
            alt="Tijori"
            className="universe-logo"
          />
          <p className="universe-text">
            Investment research platform that offers detailed insights
            on stocks, sectors, supply chains, and more.
          </p>
        </div>

        <div className="col-12 col-md-6 col-lg-4 p-4 mt-4">
          <img
            src="/media/dettio-logo.png"
            alt="Ditto"
            className="universe-logo"
          />
          <p className="universe-text">
            Personalized advice on life and health insurance.
            No spam and no mis-selling.
          </p>
        </div>

        <div className="col-12 text-center mt-5 mb-5">
          <Link
            to="/signup"
            className="btn btn-primary px-5 py-2 fs-5"
          >
            Sign up Now
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Universe;