import { useEffect, useState } from "react";
import "../css/CropDealer.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { setPurchaseStatus } from "../slice/loginSlice";
import useOrder from "../customHooks/useOrder";

// import { handleShowOrder } from "../utils/Handle";

function Crop() {
  const { handleShowOrder } = useOrder();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.login.userDetails);
  const [cropData, setCropData] = useState([]);
  const [sold, setsold] = useState(false);
  const navigate = useNavigate();
  // let lastMaxCropQuantity;

  const fetchCropData = async () => {
    try {
      const response = await axios.get("http://localhost:8087/crop/ListCrop");
      // Initialize quantityCrop for each crop to 0
      const cropsWithQuantity = response.data.map((crop) => ({
        ...crop,
        quantityCrop: 0,
      }));
      setCropData(cropsWithQuantity);
      console.log(response.data);
    } catch (error) {
      console.log(error);
    }
  };
  // const handleLastOrder = async () => {
  //   try {
  //     const response = await axios.get(
  //       "http://localhost:8087/orders/viewLastOrder"
  //     );
  //     console.log(response.data);
  //     if (response.data.orderStatus == "PAYMENT DONE") {
  //       if (lastMaxCropQuantity > response.data.quantity) {
  //         let newCropQuantity = lastMaxCropQuantity - response.data.quantity;
  //         await axios.patch(
  //           `http://localhost:8087/crop/updateQuantity/${response.data.cropId}`,
  //           {
  //             quantity: newCropQuantity,
  //           }
  //         );
  //         console.log("Quantity updated successfully");
  //       } else if (lastMaxCropQuantity < response.data.quantity) {
  //         setsold(true);
  //       }
  //     }
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  useEffect(() => {
    // handleLastOrder();
    fetchCropData();
    handleShowOrder();
  }, []);

  const incrementCounter = (index, quantity) => {
    setCropData((prevCropData) => {
      const newCropData = [...prevCropData];
      if (newCropData[index].quantityCrop < quantity) {
        newCropData[index].quantityCrop += 1;
      }
      // Increment quantityCrop
      return newCropData;
    });
  };

  const decrementCounter = (index) => {
    setCropData((prevCropData) => {
      const newCropData = [...prevCropData];
      if (newCropData[index].quantityCrop > 0) {
        newCropData[index].quantityCrop -= 1; // Decrement quantityCrop
      }
      return newCropData;
    });
  };

  const handlePurchase = (crop) => {
    dispatch(setPurchaseStatus(true));
    navigate("/order", {
      state: {
        cropType: crop.type,
        cropName: crop.name,
        cropPrice: crop.price,
        cropQuantity: crop.quantityCrop,
        cropId: crop.id,
        farmerId: crop.farmerId,
        dealerId: user.id,
        lastMaxQuantity: crop.quantity,
        cropUnit: crop.unit,
      },
    });
  };

  return (
    <>
      <div className="container">
        {cropData.length > 0 ? (
          cropData.map((crop, index) => (
            <div key={crop.id} className="crop-details">
              <h2>{crop.name}</h2>

              <h4>Crop Type: {crop.type}</h4>
              <h4>Farmer Id: {crop.farmerId}</h4>
              <h4>
                Quantity Available: {crop.quantity}
                {crop.unit}
              </h4>
              <button
                className="modButton"
                onClick={() => incrementCounter(index, crop.quantity)}
              >
                +
              </button>
              <h4 className="quantityClass">
                quantity: {crop.quantityCrop} {crop.unit}
              </h4>
              <button
                className="modButton decrement"
                onClick={() => decrementCounter(index)}
              >
                -
              </button>
              <h4>Price: ₹{crop.price}</h4>
              {crop.quantity > 0 ? (
                <button
                  className="button-33"
                  role="button"
                  onClick={() => {
                    handlePurchase(crop);
                  }}
                >
                  Purchase
                </button>
              ) : (
                <p>Out Of Stock</p>
              )}
            </div>
          ))
        ) : (
          <p>Loading crops...</p>
        )}
      </div>
    </>
  );
}

export default Crop;
