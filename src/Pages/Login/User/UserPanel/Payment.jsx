import React, { useState } from "react";

const Payment = ({ onNext }) => {
  const [selectedMethod, setSelectedMethod] = useState("");
  const [upiCode, setUpiCode] = useState("");
  const [phonePayNumber, setPhonePayNumber] = useState("");
  const [cardDetails, setCardDetails] = useState({
    number: "",
    expiry: "",
    cvc: "",
  });
  const [error, setError] = useState("");

  const handleNext = () => {
    if (selectedMethod === "UPI" && !/^\d{12}$/.test(upiCode)) {
      setError("UPI code must be exactly 12 digits.");
      return;
    }

    if (selectedMethod === "Phone-Pay" && !/^\d{10}$/.test(phonePayNumber)) {
      setError("Phone-Pay number must be exactly 10 digits.");
      return;
    }

    if (selectedMethod === "Credit/Debit Card") {
      const { number, expiry, cvc } = cardDetails;
      if (!/^\d{16}$/.test(number)) {
        setError("Card number must be 16 digits.");
        return;
      }
      if (!/^\d{2}\/\d{2}$/.test(expiry)) {
        setError("Expiry must be in MM/YY format.");
        return;
      }
      if (!/^\d{3}$/.test(cvc)) {
        setError("CVC must be 3 digits.");
        return;
      }
    }

    setError("");
    onNext(); // Proceed to confirmation
  };

  return (
    <div className="payment-section">
      <h3>Payment</h3>
      <div className="payment">
        {["Credit/Debit Card", "UPI", "Phone-Pay"].map((method) => (
          <div className="payment-div" key={method}>
            <input
              type="radio"
              name="paymentMethod"
              value={method}
              onChange={() => {
                setSelectedMethod(method);
                setUpiCode("");
                setPhonePayNumber("");
                setCardDetails({ number: "", expiry: "", cvc: "" });
                setError("");
              }}
              checked={selectedMethod === method}
            />
            <span>{method}</span>
          </div>
        ))}
      </div>

      {/* UPI Input */}
      {selectedMethod === "UPI" && (
        <div className="upi-input">
          <label htmlFor="upiCode">Enter UPI Code:</label>
          <input
            type="text"
            id="upiCode"
            value={upiCode}
            onChange={(e) => {
              const value = e.target.value;
              if (/^\d{0,12}$/.test(value)) {
                setUpiCode(value);
              }
            }}
            placeholder="Enter UPI Code"
          />
        </div>
      )}

      {/* Credit/Debit Card Inputs */}
      {selectedMethod === "Credit/Debit Card" && (
        <div className="card-inputs">
         <div className="Credit-box">
             <label>Card Number :</label>
          <input
            type="text"
            value={cardDetails.number}
            maxLength={16}
            className="CardNumber"
            onChange={(e) =>
              setCardDetails({
                ...cardDetails,
                number: e.target.value.replace(/\D/g, ""),
              })
            }
            placeholder="1234 5678 9012 3456"
          />
         </div>

          <div className="Credit-box">
            <label>Expiry (MM/YY):</label>
            <input
              type="text"
              value={cardDetails.expiry}
              className="Expiry"
              maxLength={5}
              onChange={(e) =>
                setCardDetails({ ...cardDetails, expiry: e.target.value })
              }
              placeholder="MM/YY"
            />
          </div>

          <div className="Credit-box">
            <label>CVC :</label>
            <input
              type="text"
              value={cardDetails.cvc}
              maxLength={3}
              className="cvc"
              onChange={(e) =>
                setCardDetails({
                  ...cardDetails,
                  cvc: e.target.value.replace(/\D/g, ""),
                })
              }
              placeholder="123"
            />
          </div>
        </div>
      )}

      {/* Phone-Pay Input */}
      {selectedMethod === "Phone-Pay" && (
        <div className="phonepay-input">
          <label htmlFor="phonePay">Phone-Pay Number :</label>
          <input
            type="text"
            id="phonePay"
            value={phonePayNumber}
            maxLength={10}
            onChange={(e) => {
              const value = e.target.value;
              if (/^\d{0,10}$/.test(value)) {
                setPhonePayNumber(value);
              }
            }}
            placeholder="Enter Phone-Pay Number"
          />
        </div>
      )}

      {error && <p className="error-message">{error}</p>}

      <button onClick={handleNext}>Proceed to Confirmation</button>
    </div>
  );
};

export default Payment;
