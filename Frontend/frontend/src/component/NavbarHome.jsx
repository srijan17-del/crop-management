import { useDispatch } from "react-redux";
import { NavLink } from "react-router-dom";
import { logout } from "../slice/loginSlice";
// import { ReactComponent as Brand } from "../../assets/icons/logo.svg";
import "../css/NavbarHome.css";

const NavbarHome = ({ onLoginClick, onSignupClick }) => {
  const dispatch = useDispatch();
  return (
    <nav className="navbarHome">
      <div className="containerNavbarHome">
        <div className="logoHome">Company</div>
        <div className="nav-elementsHome">
          <ul>
            <li>
              <NavLink>Home</NavLink>
            </li>
            <li onClick={onLoginClick}>
              <NavLink to="/login">Login</NavLink>
            </li>
            <li onClick={onSignupClick}>
              <NavLink>SignUp</NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default NavbarHome;
