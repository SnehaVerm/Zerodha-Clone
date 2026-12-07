import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer style={{ backgroundColor: "rgb(250, 250, 250)" }}>
      <div className="container border-top mt-5">
        <div className="row mt-5">

          {/* Logo Section */}
          <div className="col">
            <img
              src="/media/logo.svg"
              alt="Zerodha Logo"
              style={{ width: "50%" }}
            />

            <p className="mt-3">
              &copy; 2026 Sneha Verma.
              <br />
              All rights reserved.
            </p>
          </div>

          {/* Company Section */}
          <div className="col">
            <p className="fs-5 fw-semibold">Company</p>

            <Link to="/about">About</Link>
            <br />

            <Link to="/product">Products</Link>
            <br />

            <Link to="/pricing">Pricing</Link>
            <br />

            <span>Referral programme</span>
            <br />

            <span>Careers</span>
            <br />

            <span>Zerodha.tech</span>
            <br />

            <span>Press & media</span>
            <br />

            <span>Zerodha cares (CSR)</span>
            <br />
          </div>

          {/* Support Section */}
          <div className="col">
            <p className="fs-5 fw-semibold">Support</p>

            <Link to="/support">Contact</Link>
            <br />

            <Link to="/support">Support portal</Link>
            <br />

            <span>Z-Connect blog</span>
            <br />

            <Link to="/pricing">List of charges</Link>
            <br />

            <span>Downloads & resources</span>
            <br />
          </div>

          {/* Account Section */}
          <div className="col">
            <p className="fs-5 fw-semibold">Account</p>

            <Link to="/signup">Open an account</Link>
            <br />

            <span>Fund transfer</span>
            <br />

            <span>60 day challenge</span>
            <br />
          </div>
        </div>

        {/* Disclaimer Section */}
        <div className="mt-5 text-muted" style={{ fontSize: "14px" }}>
          <p>
            This website is a Zerodha Clone developed by Sneha
            Verma for educational and portfolio purposes only.
            It is not affiliated with or endorsed by Zerodha
            Broking Ltd.
          </p>

          <p>
            This project demonstrates full-stack web development
            using React.js, Node.js, Express.js and MongoDB.
            All trading operations, holdings, positions and orders
            are simulated for demonstration purposes.
          </p>

          <p>
            No real financial transactions, investments or stock
            trading are supported on this platform.
          </p>

          <p>
            Investments in securities markets are subject to
            market risks. This project does not provide financial
            or investment advice.
          </p>
        </div>

        <div className="text-center border-top mt-4 py-3 text-muted">
          <small>
            Designed and Developed by Sneha Verma | MERN Stack
            Project
          </small>
        </div>
      </div>
    </footer>
  );
}

export default Footer;