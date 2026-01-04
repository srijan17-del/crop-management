// import React from 'react';
import CropFarmer from "./CropFarmer";
import "../css/Dealer.css";
// import logo from '../assets/logo.webp'
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../slice/loginSlice";
import { useSelector } from "react-redux";
import NavbarDealer from "./NavbarDealer";
import NavbarFarmer from "./NavbarFarmer";
import Footer from "./Footer";
import InfoSection from "./InfoSection";
const Farmer = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userDetails = useSelector((state) => state.login.userDetails);

  return (
    <>
      <NavbarFarmer></NavbarFarmer>
      <div className="dealer-body">
        {/* <div className="dealer-profile">
          <img src="https://artisticdie.com/wp-content/uploads/2022/10/pic.png"></img>
          <h2>{userDetails.name}</h2>
          <ul className="sidebar-list">
            <li>
              <a href="/farmer">
                <i className="fa fa-home"></i>
                <span>Home</span>
              </a>
            </li>

            <li>
              <a href="/settingFarmer">
                <i className="fa fa-money"></i>
                <span onClick={() => navigate("/setting")}>Setting</span>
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
        <div className="dealer-dashboard">
          <div className="dealer-purchase">
            <p className="title">
              Welcome, {userDetails.name}! Here you can add or delete your
              crops.
            </p>
            {/* Add more functionality specific to dealers here */}
            <CropFarmer />
          </div>
          <InfoSection></InfoSection>
          <Footer></Footer>
        </div>
      </div>
    </>
  );
};

export default Farmer;
