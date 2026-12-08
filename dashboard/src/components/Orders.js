import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Orders = () => {
  const [allOrders, setAllOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(
        "https://zerodha-clone-21zn.onrender.com/allOrders"
      )
      .then((res) => {
        setAllOrders(res.data);
      })
      .catch((err) => {
        console.error(err);
        setError("Unable to load orders");
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading orders...</p>;

  if (error) return <p>{error}</p>;

  return (
    <div className="orders">
      <h3 className="title">
        Orders ({allOrders.length})
      </h3>

      {allOrders.length === 0 ? (
        <div className="no-orders">
          <p>No orders placed yet</p>

          <Link to="/" className="btn">
            Get started
          </Link>
        </div>
      ) : (
        <div className="order-table">
          <table>
            <thead>
              <tr>
                <th>Instrument</th>
                <th>Type</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {allOrders.map((order) => (
                <tr key={order._id}>
                  <td>{order.name}</td>

                  <td
                    className={
                      order.mode === "BUY"
                        ? "profit"
                        : "loss"
                    }
                  >
                    {order.mode}
                  </td>

                  <td>{order.qty}</td>

                  <td>
                    ₹{Number(order.price).toFixed(2)}
                  </td>

                  <td>
                    ₹{(order.qty * order.price).toFixed(2)}
                  </td>

                  <td>Saved</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Orders;