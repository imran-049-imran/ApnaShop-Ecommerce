import React, { useEffect, useState } from "react";
import axios from "axios";
import { assets } from "../../assets/assets";
import "./Order.css";

const Order = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const API_URL = "http://localhost:8081/api/orders";

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/admin`);
      setOrders(response.data || []);
      setErrorMsg("");
    } catch (err) {
      console.error("Error fetching orders:", err);
      setErrorMsg("Failed to fetch orders. Please check backend access.");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (event, orderId) => {
    try {
      await axios.patch(
        `${API_URL}/${orderId}/status?status=${event.target.value}`,
        {}
      );
      fetchOrders();
    } catch (err) {
      setErrorMsg("Failed to update order status.");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="orders-container">
      <div className="orders-card">
        <h3 className="mb-3 fw-bold">Orders</h3>

        {loading ? (
          <div className="loading-skeleton">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="skeleton-row"></div>
            ))}
          </div>
        ) : errorMsg ? (
          <h4 className="error-msg">{errorMsg}</h4>
        ) : orders.length === 0 ? (
          <h4 className="no-orders">No Orders Found</h4>
        ) : (
          <table className="orders-table">
            <thead>
              <tr>
                <th>Parcel</th>
                <th>Products & Address</th>
                <th>User</th>
                <th>Amount</th>
                <th>Count</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id || order.stripeOrderId} className="order-row">
                  {/* IMAGE */}
                  <td>
                    <img
                      src={assets.parcel}
                      className="order-image"
                      alt="parcel"
                    />
                  </td>

                  {/* PRODUCTS + ADDRESS */}
                  <td>
                    <div className="order-items">
                      {order.orderedItems?.map((item, idx) => (
                        <span key={idx}>
                          {item.name} × {item.quantity}
                          {idx !== order.orderedItems.length - 1 && ", "}
                        </span>
                      ))}
                    </div>
                    <div className="order-address">{order.userAddress}</div>
                  </td>

                  {/* USER NAME */}
                  <td className="order-user">
                    {order.userName || order.userId}
                  </td>

                  {/* AMOUNT */}
                  <td className="order-amount">₹{order.amount?.toFixed(2)}</td>

                  {/* COUNT */}
                  <td className="order-count">
                    Products: {order.orderedItems?.length || 0}
                  </td>

                  {/* STATUS */}
                  <td>
                    <select
                      className="order-status-dropdown"
                      value={order.orderStatus}
                      onChange={(event) => updateStatus(event, order.id)}
                    >
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Order;