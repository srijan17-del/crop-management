import "./App.css";
// import Dashboard from "./component/Dashboard";
import Farmer from "./component/Farmer";
// import Crop from './component/CropDealer';
import Dealer from "./component/Dealer";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Order from "./component/Order";
// import Setting from './component/SettingFarmer';
import SettingDealer from "./component/SettingDealer";
import SettingFarmer from "./component/SettingFarmer";
import DealerOrders from "./component/dealerOrders";
import { Toaster } from "react-hot-toast";
// import Login from "./component/Login";
import Root from "./component/Root";

const router = createBrowserRouter([
  {
    // path: "/",
    // element: (
    //   <div>
    //     <Dashboard />
    //   </div>
    // ),
  },
  {
    path: "/farmer",
    element: (
      <div>
        <Farmer />
      </div>
    ),
  },
  {
    path: "/dealer",
    element: (
      <div>
        <Dealer />
      </div>
    ),
  },
  {
    path: "/order",
    element: (
      <div>
        <Order />
      </div>
    ),
  },
  {
    path: "/settingFarmer",
    element: (
      <div>
        <SettingFarmer />
      </div>
    ),
  },
  {
    path: "/settingDealer",
    element: (
      <div>
        <SettingDealer />
      </div>
    ),
  },
  {
    path: "/dealerOrders",
    element: (
      <div>
        <DealerOrders />
      </div>
    ),
  },
  {
    // path: "/login",
    // element: (
    //   <div>
    //     <Login />
    //   </div>
    // ),
  },
  {
    path: "/",
    element: (
      <div>
        <Root />
      </div>
    ),
  },
]);

function App() {
  return (
    <div className="body">
      <Toaster></Toaster>
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
