import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { logout } from "../slice/loginSlice";
import axios from "axios";
import "../css/DealerOrder.css"; // Import your CSS file
import NavbarDealer from "./NavbarDealer";
import dashboardImage1 from "../assets/img.jpg"; // Adjust the path as necessary
import dashboardImage2 from "../assets/img2.jpeg"; // Add more images as needed
import dashboardImage3 from "../assets/img3.jpg";
import Footer from "./Footer";

const DealerOrders = () => {
  const images = [dashboardImage1, dashboardImage2, dashboardImage3];
  const [currentImageIndex, setCurrentImageIndex] = useState(2);
  const dispatch = useDispatch();
  const userDetails = useSelector((state) => state.login.userDetails);
  const purchaseStatus = useSelector((state) => state.login.purchaseStatus);
  const [orderData, setOrderData] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null); // State for selected order
  const [isModalOpen, setIsModalOpen] = useState(false); // State for modal visibility

  const handleShowOrder = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8080/orders/listOrders/${userDetails.id}`
      );
      console.log(response.data);

      setOrderData(response.data);
      console.log(response.data.length);
      if (
        purchaseStatus === true &&
        response.data[response.data.length - 1].orderStatus === "PAYMENT DONE"
      ) {
        let updateMaxQuantity =
          response.data[response.data.length - 1].lastMaxQuantity -
          response.data[response.data.length - 1].cropQuantity;
        console.log(updateMaxQuantity);

        const cropResponse = await axios.put(
          `http://localhost:8087/crop/updateCropQuantity/${
            response.data[response.data.length - 1].cropId
          }/${updateMaxQuantity}`
        );
        console.log(cropResponse.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    handleShowOrder();
  }, []);

  const openModal = (order) => {
    setSelectedOrder(order);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedOrder(null);
  };

  return (
    <>
      <NavbarDealer />
      <div className="dealerOrdersContainer">
        <img
          src={images[currentImageIndex]}
          alt="Dashboard"
          className="backgroundHome-image"
        />
        <div className="orderListContainer">
          {orderData.length > 0 ? (
            <div className="order-cards">
              {orderData.map((order, index) => (
                <div className="order-card" key={order.id}>
                  <h3>Order {index + 1}</h3> {/* Order number */}
                  <p>
                    <strong>Crop Name:</strong> {order.cropName}
                  </p>
                  <p>
                    <strong>Amount:</strong> ₹{order.amount}
                  </p>
                  <p>
                    <strong>Order Status:</strong> {order.orderStatus}
                  </p>
                  <p>
                    <strong>Farmer ID:</strong> {order.farmerId}
                  </p>
                  <p>
                    <strong>Crop Quantity:</strong> {order.cropQuantity}
                    {order.unit}
                  </p>
                  <button
                    className="setting-button"
                    onClick={() => openModal(order)}
                  >
                    View Details
                  </button>{" "}
                  {/* View details button */}
                </div>
              ))}
            </div>
          ) : (
            <p>No Orders</p>
          )}
        </div>

        {/* Modal for displaying order details */}
        {isModalOpen && (
          <div className="modal-overlay">
            <div className="modal-content">
              <h2>Order Details</h2>
              {selectedOrder && (
                <>
                  <p>
                    <strong>Order ID:</strong> {selectedOrder.orderId}
                  </p>
                  <p>
                    <strong>Crop Name:</strong> {selectedOrder.cropName}
                  </p>
                  <p>
                    <strong>RazorPay OrderId:</strong>{" "}
                    {selectedOrder.razorpayOrderId}
                  </p>
                  <p>
                    <strong>Amount:</strong> ₹{selectedOrder.amount}
                  </p>
                  <p>
                    <strong>Order Status:</strong> {selectedOrder.orderStatus}
                  </p>
                  <p>
                    <strong>Farmer ID:</strong> {selectedOrder.farmerId}
                  </p>
                  <p>
                    <strong>Crop ID:</strong> {selectedOrder.cropId}
                  </p>
                  <p>
                    <strong>Crop Quantity:</strong> {selectedOrder.cropQuantity}
                  </p>
                </>
              )}
              <button onClick={closeModal}>Close</button>
            </div>
          </div>
        )}
      </div>
      <Footer></Footer>
    </>
  );
};

export default DealerOrders;
