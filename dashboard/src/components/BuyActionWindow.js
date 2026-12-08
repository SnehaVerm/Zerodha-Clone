import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import GeneralContext from "./GeneralContext";
import "./BuyActionWindow.css";

const BuyActionWindow = ({ uid }) => {
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(0.0);
  const [loading, setLoading] = useState(false);

  const generalContext = useContext(GeneralContext);
  const navigate = useNavigate();

  const handleBuyClick = async () => {
    if (loading) return;

    const qty = Number(stockQuantity);
    const price = Number(stockPrice);

    // Validation
    if (
      !Number.isSafeInteger(qty) ||
      qty <= 0 ||
      !Number.isFinite(price) ||
      price <= 0
    ) {
      alert("Please enter valid quantity and price");
      return;
    }

    try {
      setLoading(true);

      await axios.post(
        "https://zerodha-clone-21zn.onrender.com/newOrder",
        {
          name: uid,
          qty: qty,
          price: price,
          mode: "BUY",
        }
      );

      alert("Demo order saved successfully!");

      generalContext.closeBuyWindow();

      navigate("/orders", { replace: true });

      // Refresh order history
      window.dispatchEvent(new Event("ordersUpdated"));

    } catch (error) {
      console.error("Order Error:", error);

      alert(
        error.response?.data?.message ||
        "Unable to place order. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCancelClick = () => {
    generalContext.closeBuyWindow();
  };

  return (
    <div
      className="container"
      id="buy-window"
      draggable="true"
    >
      <h3>Buy {uid}</h3>

      <div className="regular-order">
        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              name="qty"
              id="qty"
              min="1"
              step="1"
              onChange={(e) =>
                setStockQuantity(e.target.value)
              }
              value={stockQuantity}
            />
          </fieldset>

          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              name="price"
              id="price"
              min="0.05"
              step="0.05"
              onChange={(e) =>
                setStockPrice(e.target.value)
              }
              value={stockPrice}
            />
          </fieldset>
        </div>
      </div>

      <div className="buttons">
        <span>
          Total amount ₹
          {(stockQuantity * stockPrice).toFixed(2)}
        </span>

        <div>
          <button
            className="btn btn-blue"
            onClick={handleBuyClick}
            disabled={loading}
          >
            {loading ? "Saving..." : "Buy"}
          </button>

          <button
            className="btn btn-grey"
            onClick={handleCancelClick}
            disabled={loading}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default BuyActionWindow;