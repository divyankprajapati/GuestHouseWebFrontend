import React, { useState } from "react";
import "./Booking.css";
import Payment from "./Payment";
import Confirmation from "./BookingConfirmed";

const Booking = () => {
  const [formData, setFormData] = useState({
    checkinDate: "",
    checkoutDate: "",
    guestHouse: "",
    address: "",
    roomNo: "",
    bedNo: "",
    gender: "",
    purpose: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const userId = 7; // Replace with actual user ID from auth

    const payload = {
      guestHouseId: parseInt(formData.guestHouse),
      roomId: parseInt(formData.roomNo),
      bedId: parseInt(formData.bedNo),
      startDate: formData.checkinDate,
      endDate: formData.checkoutDate,
      address: formData.address,
      price: 2000,
      gender: formData.gender,
      purpose: formData.purpose,
      status: "Pending"
    };

    try {
      const response = await fetch(
        `https://localhost:7040/api/Booking?userId=${userId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      if (response.ok) {
        alert("Booking successful!");

        // ✅ Reset the form
        setFormData({
          checkinDate: "",
          checkoutDate: "",
          guestHouse: "",
          address: "",
          roomNo: "",
          bedNo: "",
          gender: "",
          purpose: "",
        });

        // Optional: Reset the checkbox
        const termsCheckbox = document.getElementById("terms");
        if (termsCheckbox) termsCheckbox.checked = false;
      } else {
        const errorText = await response.text();
        console.error("Booking failed:", errorText);
      }
    } catch (error) {
      console.error("API error:", error);
    }
  };

  return (
    <div className="Booking-Countainer">
      <div className="booking-container">
        <h2 className="form-title">Guest House Booking</h2>

        <form className="booking-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="checkinDate">Check-in Date*</label>
              <div className="input-with-icon">
                <input
                  type="date"
                  id="checkinDate"
                  name="checkinDate"
                  value={formData.checkinDate}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="checkoutDate">Check-out Date*</label>
              <div className="input-with-icon">
                <input
                  type="date"
                  id="checkoutDate"
                  name="checkoutDate"
                  value={formData.checkoutDate}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="guestHouse">Guest House ID</label>
              <div className="select-wrapper">
                <select
                  id="guestHouse"
                  name="guestHouse"
                  value={formData.guestHouse}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>Guest house ID</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                </select>
                <span className="select-arrow"></span>
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="address">Location*</label>
              <div className="select-wrapper">
                <select
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>Select location</option>
                  <option value="Ahmedabad">Ahmedabad</option>
                  <option value="Mehsana">Mehsana</option>
                  <option value="Siddhpur">Siddhpur</option>
                </select>
                <span className="select-arrow"></span>
              </div>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="roomNo">Room No*</label>
              <div className="select-wrapper">
                <select
                  id="roomNo"
                  name="roomNo"
                  value={formData.roomNo}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>Select a room</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                </select>
                <span className="select-arrow"></span>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="bedNo">Bed No*</label>
              <div className="select-wrapper">
                <select
                  id="bedNo"
                  name="bedNo"
                  value={formData.bedNo}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>Select a bed</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                </select>
                <span className="select-arrow"></span>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="gender">Gender*</label>
              <div className="select-wrapper">
                <select
                  id="gender"
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
                <span className="select-arrow"></span>
              </div>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group full-width">
              <label htmlFor="purpose">Purpose*</label>
              <textarea
                id="purpose"
                name="purpose"
                rows="5"
                value={formData.purpose}
                onChange={handleChange}
                placeholder="Purpose is required"
                required
              ></textarea>
            </div>
          </div>

          <div className="form-group checkbox-group">
            <input type="checkbox" id="terms" name="terms" required />
            <label htmlFor="terms">
              I agree to the{" "}
              <a href="#" className="terms-link">Terms & Conditions</a>
            </label>
          </div>

          <div className="form-actions">
            <button type="submit" className="book-now-button">
              Book Now
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Booking;
