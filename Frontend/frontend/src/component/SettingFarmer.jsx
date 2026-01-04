import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import "../css/Setting.css";
// import "../css/Dealer.css";
import axios from "axios";
import { updateUser, logout } from "../slice/loginSlice"; // Assuming you have clearUser  action in your slice
import NavbarFarmer from "./NavbarFarmer";
import dashboardImage1 from "../assets/img.jpg"; // Adjust the path as necessary
import dashboardImage2 from "../assets/img2.jpeg"; // Add more images as needed
import dashboardImage3 from "../assets/img3.jpg";
import toast from "react-hot-toast";
import Footer from "./Footer";

const SettingFarmer = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const data = useSelector((state) => state.login.Data);
  const userDetails = useSelector((state) => state.login.userDetails);
  const images = [dashboardImage1, dashboardImage2, dashboardImage3];
  const [currentImageIndex, setCurrentImageIndex] = useState(2);

  const [form, setForm] = useState({
    name: data.name,
    email: data.email,
    password: data.password,
  });
  const [showConfirmPopup, setShowConfirmPopup] = useState(false); // State for confirmation popup

  const handleUpdate = async () => {
    try {
      const response = await axios.put(
        `http://localhost:8091/api/user/updateUser/${userDetails.id}`,
        form
      );
      const userDetailsResponse = await axios.get(
        `http://localhost:8091/api/user/getUser/${form.email}`
      );
      toast.success("Profile updated successfully");
      console.log("User  updated successfully:", response.data);
      console.log(userDetailsResponse.data);
      dispatch(
        updateUser({
          name: form.name,
          email: form.email,
          userDetails: userDetailsResponse.data,
        })
      );
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  const handleDelete = async () => {
    try {
      navigate("/");
      await axios.delete(
        `http://localhost:8091/api/user/deleteUser/${userDetails.id}`
      ); // Adjust the endpoint as necessary
      toast.success("Profile deleted successfully");
      console.log("User  deleted successfully");
      dispatch(logout()); // Clear user data from Redux
      // Redirect to login page
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  return (
    <>
      <NavbarFarmer></NavbarFarmer>
      <div className="dealer-body">
        <img
          src={images[currentImageIndex]}
          alt="Dashboard"
          className="backgroundHome-image"
        />
        {/* <div className="dealer-profile">
            <img
              src="https://artisticdie.com/wp-content/uploads/2022/10/pic.png"
              alt="User  Profile"
            />
            <h2>{data.name}</h2>
            <ul className="sidebar-list">
              <li>
                <a href="/dealer">
                  <i className="fa fa-home"></i>
                  <span>Home</span>
                </a>
              </li>
              <li>
                <a href="/settingDealer">
                  <i className="fa fa-money"></i>
                  <span>Setting</span>
                </a>
              </li>
              <li>
                <a href="/">
                  <i className="fa fa-cog"></i>
                  <span onClick={() => dispatch(logout())}>Logout</span>
                </a>
              </li>
            </ul>
          </div> */}
        <div className="profileContainer">
          <div className="update-profile">
            <h3>Update Profile</h3>
            <div className="inputGroupContainer">
              <div className="inputGroup">
                <label>Username : </label>
                <input
                  className="detailsInput"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="inputGroup">
                <label>Email : </label>
                <input
                  className="detailsInput"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>

            <button className="setting-button" onClick={handleUpdate}>
              Done
            </button>
          </div>
          <div className="delete-profile">
            <h3>Delete Profile</h3>
            <button
              className="setting-button"
              onClick={() => setShowConfirmPopup(true)}
            >
              Delete
            </button>
          </div>
        </div>

        {/* Confirmation Popup */}
        {showConfirmPopup && (
          <div className="confirm-popup">
            <div className="popup-content">
              <h4>Are you sure you want to delete your profile?</h4>
              <button onClick={handleDelete}>Yes</button>
              <button onClick={() => setShowConfirmPopup(false)}>No</button>
            </div>
          </div>
        )}
      </div>
      <Footer></Footer>
    </>
  );
};
export default SettingFarmer;
