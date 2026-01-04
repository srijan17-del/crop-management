import React from "react";
import { useEffect, useState } from "react";
import "../css/CropFarmer.css";
import "../css/CropModal.css";

// import "../css/CropDealer.css";
import axios from "axios";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import dashboardImage1 from "../assets/img.jpg"; // Adjust the path as necessary
import dashboardImage2 from "../assets/img2.jpeg"; // Add more images as needed
import dashboardImage3 from "../assets/img3.jpg";

function Crop() {
  const userDetails = useSelector((state) => state.login.userDetails);
  const [cropData, setCropData] = useState([]);
  const [cropForm, setCropForm] = useState({
    type: "",
    name: "",
    price: "",
    quantity: "",
    unit: "",
    farmerId: userDetails.id,
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isUpdateMode, setIsUpdateMode] = useState(false); // New state for update mode
  const [selectedCropId, setSelectedCropId] = useState(null); // New state for the selected crop ID

  const id = userDetails.id;
  const images = [dashboardImage1, dashboardImage2, dashboardImage3];
  const [currentImageIndex, setCurrentImageIndex] = useState(2);

  // Function to fetch crop data
  const fetchCropData = async (id) => {
    try {
      const response = await axios.get(
        `http://localhost:8087/crop/ListCropFarmer/${id}`
      );
      setCropData(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  // Function to handle adding a new crop
  const handleAddCrop = async () => {
    try {
      await axios.post("http://localhost:8087/crop/addCrop", cropForm);
      fetchCropData(id); // Refresh the crop data after adding
      setIsModalOpen(false); // Close the modal
      resetCropForm(); // Reset form
      toast.success("Crop added successfully");
    } catch (error) {
      console.log(error);
      toast.error(
        "Check for missing fields and crop type and name should be only alphabets"
      );
    }
  };

  // Function to handle updating a crop
  const handleUpdateCrop = async () => {
    try {
      await axios.put(
        `http://localhost:8087/crop/updateCrop/${selectedCropId}`,
        cropForm
      );
      fetchCropData(id); // Refresh the crop data after updating
      setIsModalOpen(false); // Close the modal
      resetCropForm(); // Reset form
      setIsUpdateMode(false); // Reset update mode
      toast.success("Crop updated successfully");
    } catch (error) {
      console.log(error);
      toast.error(
        "Check for missing fields and crop type and name should be only alphabets"
      );
    }
  };

  const handleDeleteCrop = async (e) => {
    try {
      await axios.delete(
        `http://localhost:8087/crop/deleteCrop/${e.target.value}`
      );
      fetchCropData(id);
      toast.success("Crop deleted successfully");
    } catch (error) {
      console.log(error);
      toast.error("Failed to delete crop");
    }
  };

  const openUpdateModal = (crop) => {
    setCropForm({
      type: crop.type,
      name: crop.name,
      price: crop.price,
      farmerId: userDetails.id,
    });
    setSelectedCropId(crop.id); // Set the selected crop ID
    setIsUpdateMode(true); // Set update mode
    setIsModalOpen(true); // Open modal
  };

  const resetCropForm = () => {
    setCropForm({ type: "", name: "", price: "", farmerId: userDetails.id });
    setSelectedCropId(null); // Reset selected crop ID
  };

  useEffect(() => {
    fetchCropData(id);
  }, []);

  return (
    <>
      <div className="farmerContainer">
        <img
          src={images[currentImageIndex]}
          alt="Dashboard"
          className="backgroundHome-image"
        />
        <div className="containerFarmer">
          {cropData.length > 0 ? (
            cropData.map((crop) => (
              <div key={crop.id} className="crop-detailsFarmer">
                <div className="crop-infoFarmer">
                  <h2>Crop Name: {crop.name}</h2>
                  <h4>Crop Type: {crop.type}</h4>
                  <h4>Price: ₹{crop.price}</h4>
                  <h4>
                    Quantity: {crop.quantity} {crop.unit}
                  </h4>
                </div>
                <div className="crop-actionsFarmer">
                  <button
                    onClick={handleDeleteCrop}
                    value={crop.id}
                    className="button-33"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => openUpdateModal(crop)}
                    className="button-33"
                  >
                    Update
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p>No crops found</p>
          )}
        </div>
        <div className="add-crop-button-container">
          <button className="button-33" onClick={() => setIsModalOpen(true)}>
            Add Crop
          </button>
        </div>
      </div>
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>{isUpdateMode ? "Update Crop" : "Add Crop"}</h2>
            <label>
              Crop Type:
              <input
                type="text"
                value={cropForm.type}
                onChange={(e) =>
                  setCropForm({ ...cropForm, type: e.target.value })
                }
              />
            </label>
            <label>
              Crop Name:
              <input
                type="text"
                value={cropForm.name}
                onChange={(e) =>
                  setCropForm({ ...cropForm, name: e.target.value })
                }
              />
            </label>
            <label>
              Crop Price:
              <input
                type="number"
                value={cropForm.price}
                onChange={(e) =>
                  setCropForm({ ...cropForm, price: e.target.value })
                }
              />
            </label>
            <label>
              Crop Quantity:
              <input
                type="number"
                value={cropForm.quantity}
                onChange={(e) =>
                  setCropForm({ ...cropForm, quantity: e.target.value })
                }
              />
            </label>
            <label>
              Crop Unit:
              <input
                type="text"
                value={cropForm.unit}
                onChange={(e) =>
                  setCropForm({ ...cropForm, unit: e.target.value })
                }
              />
            </label>
            <button
              className="button-33"
              onClick={isUpdateMode ? handleUpdateCrop : handleAddCrop}
            >
              {isUpdateMode ? "Update" : "Register"}
            </button>
            <button
              className="button-33"
              onClick={() => {
                setIsModalOpen(false);
                setIsUpdateMode(false);
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Crop;
