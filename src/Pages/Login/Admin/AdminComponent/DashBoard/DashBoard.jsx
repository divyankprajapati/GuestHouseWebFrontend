import React, { useState } from "react";
import "./DashBoard.css";
import { Box, TextField, Typography } from "@mui/material";
import { AdapterDayjs } from "@mui/x-date-pickers-pro/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers-pro";
import { DateRangePicker } from "@mui/x-date-pickers-pro";
import dayjs from "dayjs";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

import {
  FaCalendarAlt,
  FaBed,
  FaCommentDots,
  FaCalendarCheck,
  FaBell,
  FaSignInAlt,
  FaSignOutAlt,
  FaArrowRight,
} from "react-icons/fa";

const DashBoard = () => {
  const [date, setDate] = useState(new Date());
  const [value, setValue] = useState([dayjs(), dayjs()]);

  const dashboardData = [
    {
      title: "Available Room",
      value: 0,
      date: "Jun 08, 2025",
      icon: <FaBed />,
      iconColor: "#66bb6a",
    },
    {
      title: "Reservation",
      value: 5,
      date: "Jun 08, 2025",
      icon: <FaCalendarCheck />,
      iconColor: "#ba68c8",
    },
    {
      title: "Pending Request",
      value: 1,
      date: "Jun 08, 2025",
      icon: <FaBell />,
      iconColor: "#ef5350",
    },
    {
      title: "Check In",
      value: 0,
      date: "Jun 08, 2025",
      icon: <FaSignInAlt />,
      iconColor: "#42a5f5",
    },
    {
      title: "Check Out",
      value: 0,
      date: "Jun 08, 2025",
      icon: <FaSignOutAlt />,
      iconColor: "#ffa726",
    },
  ];

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Guest House System</h1>
      <div className="breadcrumb">
        <a href="#">Home</a> / <span>Dashboard</span>
      </div>

      <div className="dashboard-cards-flex">
        {dashboardData.map((card, index) => (
          <div className="dashboard-card" key={index}>
            <div className="card-header">
              <h3 className="card-title">{card.title}</h3>
              <div className="card-icon" style={{ color: card.iconColor }}>
                {card.icon}
              </div>
            </div>
            <p className="card-date">{card.date}</p>
            <div className="card-value-wrapper">
              <span className="card-value">{card.value}</span>
              {card.arrowIcon && <FaArrowRight className="card-arrow-icon" />}
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-bottom-section">
        <div className="calendar-container">
          <h2 className="calendar-title">Scheduler</h2>
          <Calendar onChange={setDate} value={date} calendarType="gregory" />
        </div>

        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <Box className="date-range-box">
            <Typography variant="h6" className="date-range-title">
              Select Booking Date Range
            </Typography>
            <DateRangePicker
              value={value}
              onChange={(newValue) => setValue(newValue)}
              calendars={1}
              renderInput={(startProps, endProps) => (
                <>
                  <TextField {...startProps} fullWidth size="small" />
                  <Box sx={{ mx: 1 }}> — </Box>
                  <TextField {...endProps} fullWidth size="small" />
                </>
              )}
            />
            <div className="bed-summary">
              <div className="bed-item">
                <span className="label available">
                  <span className="line"></span> Available
                </span>
                <span className="value">0</span>
              </div>
              <div className="bed-item">
                <span className="label occupied">
                  <span className="line"></span> Occupied
                </span>
                <span className="value">62</span>
              </div>
              <div className="bed-item">
                <span className="label revenue">
                  <span className="line"></span> Revenue
                </span>
                <span className="value">₹149,000.00</span>
              </div>
            </div>
          </Box>
        </LocalizationProvider>
      </div>

      <footer className="dashboard-footer">Copyright © 2025</footer>
    </div>
  );
};

export default DashBoard;