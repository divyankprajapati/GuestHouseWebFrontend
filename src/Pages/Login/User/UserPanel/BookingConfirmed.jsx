// src/components/Confirmation.js
import React from "react";

const Confirmation = ({ onReset }) => {
  return (
    <div className="confirmation-section">
      <h3>Booking Confirmed!</h3>
      <p>Thank you for booking. You will receive an email shortly.</p>
      <button onClick={onReset}>Confirmed</button>
    </div>
  );
};

export default Confirmation;
