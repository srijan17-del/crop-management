// src/hooks/useOrder.js
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { logout } from "../slice/loginSlice"; // Adjust the path as necessary

const useOrder = () => {
  const dispatch = useDispatch();
  const userDetails = useSelector((state) => state.login.userDetails);
  const purchaseStatus = useSelector((state) => state.login.purchaseStatus);
  const [orderData, setOrderData] = useState([]);

  const handleShowOrder = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8080/orders/listOrders/${userDetails.id}`
      );
      setOrderData(response.data);

      if (
        purchaseStatus === true &&
        response.data[response.data.length - 1].orderStatus === "PAYMENT DONE"
      ) {
        let updateMaxQuantity =
          response.data[response.data.length - 1].lastMaxQuantity -
          response.data[response.data.length - 1].cropQuantity;

        const cropResponse = await axios.put(
          `http://localhost:8087/crop/updateCropQuantity/${
            response.data[response.data.length - 1].cropId
          }/${updateMaxQuantity}`
        );
      }
    } catch (error) {
      console.log(error);
      // Optionally handle logout on error
    }
  };

  useEffect(() => {
    if (userDetails) {
      handleShowOrder();
    }
  }, [userDetails]); // Add userDetails as a dependency

  return { handleShowOrder }; // Return handleShowOrder
};

export default useOrder;
