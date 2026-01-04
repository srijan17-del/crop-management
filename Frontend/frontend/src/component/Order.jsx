import { useEffect, useState } from "react";
import "../css/Order.css"; // Assuming you want to keep styles in a separate CSS file
import { useLocation } from "react-router-dom";

const Order = () => {
  const location = useLocation();
  const {
    cropType,
    cropName,
    cropPrice,
    cropQuantity,
    lastMaxQuantity,
    farmerId,
    dealerId,
    cropId,
    cropUnit,
  } = location.state || {};
  const [amount] = useState(cropPrice * cropQuantity);
  console.log(cropQuantity);
  console.log(amount);
  let unit = cropUnit;
  useEffect(() => {
    const loadRazorpayScript = () => {
      return new Promise((resolve) => {
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.onload = () => {
          resolve(true);
        };
        document.body.appendChild(script);
      });
    };

    loadRazorpayScript();
  }, []);

  const createOrder = async () => {
    const response = await fetch("http://localhost:8080/orders/createOrder", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        cropType,
        cropName,
        amount,
        farmerId,
        dealerId,
        cropId,
        cropQuantity,
        lastMaxQuantity,
        unit,
      }),
    });
    const order = await response.json();
    return order;
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    const order = await createOrder();

    const options = {
      key: "rzp_test_OMgkhKxsXBJQTk", // your Razorpay key id
      amount: order.amount,
      currency: "INR",
      name: "ABHISHEK KUMAR", // Name of your Razorpay account
      description: "Order for Test",
      order_id: order.razorpayOrderId,
      receipt: order.email, // If you need to send a receipt, handle accordingly
      callback_url: "http://localhost:8080/orders/paymentCallback",
      prefill: {
        name: order.cropName, // Assuming cropName is intended for name
        email: order.email, // This might still need to be updated
      },
      theme: {
        color: "#339900",
      },
    };

    const rzp1 = new window.Razorpay(options);
    rzp1.open();
  };

  return (
    <div className="wrapper">
      <div className="container">
        <h1>Place Your Order</h1>
        <form onSubmit={handlePayment}>
          <table>
            <tbody>
              <tr>
                <td>Crop Type:</td>
                <td>
                  <input type="text" value={cropType} required />
                </td>
              </tr>
              <tr>
                <td>Crop Name:</td>
                <td>
                  <input type="text" value={cropName} required />
                </td>
              </tr>
              <tr>
                <td>Amount:</td>
                <td>
                  <input type="number" value={amount} required />
                </td>
              </tr>
              <tr>
                <td></td>
                <td>
                  <button type="submit" className="btn btn-primary">
                    Confirm Purchase
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </form>
        <div className="footer">
          <p>&copy; 2024 Varun Group. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default Order;
