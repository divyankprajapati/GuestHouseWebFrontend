import React, { useState } from "react";
import Booking from "./UserPanel/Booking";
import "./UserPenal.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarDays,
  faBookBookmark,
  faHouseChimney,
  faArrowRightFromBracket,
} from "@fortawesome/free-solid-svg-icons";
import Mybooking from "./UserPanel/MyBooking";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const UserPenal = () => {
  const [showBooking, setShowBooking] = useState(false);
  const navigate = useNavigate();

  const LogOutBtnHandler = () => {
  localStorage.removeItem("token");
  navigate("/", { replace: true });
};

  return (
    <div>
      <div className="User-container">
        <div className="Navbar">
          <div className="nav">
            <div className="item">
              <FontAwesomeIcon icon={faHouseChimney} className="nav-Icon" />
              <p>Guest House Booking System</p>
            </div>
            <h2 className="Logout" onClick={LogOutBtnHandler}>
              <FontAwesomeIcon
                icon={faArrowRightFromBracket}
                className="Log-out-icon"
              />
              <span className="sidebar-name">Log Out</span>
            </h2>
          </div>
        </div>
        <div className="User-Sidebar">
          <div className="sidebar-Item">
            <p className="sidebar-name">User Penal</p>
            <Link
              to={"/Booking"}
              className={`GH-book ${!showBooking ? "active" : ""}`}
              onClick={() => {
                setShowBooking(false);
              }}
            >
              <FontAwesomeIcon icon={faCalendarDays} className="icon" />
              <span className="sidebar-name">Book Guest House</span>
            </Link>
            <Link
              to={"/Mybooking"}
               className={`GH-book ${showBooking ? "active" : ""}`}
              onClick={() => {
                setShowBooking(true);
              }}
            >
              <FontAwesomeIcon icon={faBookBookmark} className="icon" />
              <span className="sidebar-name">My Bookings</span>
            </Link>
          </div>
        </div>
      </div>
      <div className="abc">{showBooking ? <Mybooking /> : <Booking />}</div>
    </div>
  );
};

export default UserPenal;
