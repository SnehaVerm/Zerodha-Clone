import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="home-hero">
      <div className="container text-center">

        <img
          src="/media/homeHero.png"
          alt="Hero Image"
          className="hero-image"
        />

        <h1>Invest in everything</h1>

        <p>
          Online platform to invest in stocks, derivatives,
          mutual funds, ETFs, bonds, and more.
        </p>

        <Link to="/signup" className="btn btn-primary hero-btn">
          Sign up for free
        </Link>

      </div>
    </section>
  );
}

export default Hero;