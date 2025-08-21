import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouseChimney,
  faArrowRightFromBracket,
  faChartLine,
  faList,
  faHourglassHalf,
  faBuildingUser,
  faSquarePollVertical,
} from "@fortawesome/free-solid-svg-icons";
import { useNavigate, Link, Outlet, useLocation } from "react-router-dom";
import "./AdminPanel.css";

const AdminPanel = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const LogOutBtnHandler = () => {
  localStorage.removeItem("token");
  navigate("/", { replace: true });
};


  const isActive = (path) => location.pathname.includes(path);

  return (
    <div>
      <div className="User-container">
        <div className="Navbar">
          <div className="item">
            <FontAwesomeIcon icon={faHouseChimney} className="nav-Icon" />
            <p>Guest House Booking System</p>
          </div>
          <h2 className="Logout" onClick={LogOutBtnHandler}>
            <FontAwesomeIcon icon={faArrowRightFromBracket} className="Log-out-icon" />
            <span className="sidebar-name">Log Out</span>
          </h2>
        </div>

        <div className="User-Sidebar">
          <div className="sidebar-Item">
            <p className="sidebar-name">Admin Panel</p>

            <Link to="dashboard" className={`GH-book ${isActive("/dashboard") ? "active" : ""}`}>
              <FontAwesomeIcon icon={faChartLine} className="nav-Icon" />
              <span className="sidebar-name">Dashboard</span>
            </Link>

            <Link to="booking" className={`GH-book ${isActive("/booking") ? "active" : ""}`}>
              <FontAwesomeIcon icon={faList} className="icon" />
              <span className="sidebar-name">Reservation List</span>
            </Link>

            <Link to="pendingRequest" className={`GH-book ${isActive("/pendingRequest") ? "active" : ""}`}>
              <FontAwesomeIcon icon={faHourglassHalf} className="icon" />
              <span className="sidebar-name">Pending Requests</span>
            </Link>

            <Link to="guesthouse" className={`GH-book ${isActive("/guesthouse") ? "active" : ""}`}>
              <FontAwesomeIcon icon={faBuildingUser} className="icon" />
              <span className="sidebar-name">Guest House Master</span>
            </Link>

            <Link to="mybooking" className={`GH-book ${isActive("/mybooking") ? "active" : ""}`}>
              <FontAwesomeIcon icon={faSquarePollVertical} className="icon" />
              <span className="sidebar-name">Reports</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="abc">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminPanel;
