import ExistingGuestHouse from "./ExistingGuestHouse";
import "./GuestHouseMaster.css";
import React, { useState, useEffect, useCallback } from "react";
import Bed from "./Bed";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrashCan } from "@fortawesome/free-solid-svg-icons";

const GuestHouseMaster = () => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "",
    address: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [guestHouses, setGuestHouses] = useState([]);
  const [tableLoading, setTableLoading] = useState(false);
  const [search, setSearch] = useState(""); // <-- Add search state

  // Fetch all guest houses from API
  const fetchGuestHouses = useCallback(async () => {
    setTableLoading(true);
    try {
      const response = await fetch("https://localhost:7040/api/GuestHouse");
      if (!response.ok) throw new Error("Failed to fetch guest houses.");
      const data = await response.json();
      setGuestHouses(data);
    } catch (err) {
      setError("Could not load guest house data.");
    } finally {
      setTableLoading(false);
    }
  }, []);

  // Fetch guest houses when step 1 is active
  useEffect(() => {
    if (step === 1) {
      fetchGuestHouses();
    }
  }, [step, fetchGuestHouses]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle submit for Step 1 (Guest House)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      const response = await fetch("https://localhost:7040/api/GuestHouse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          address: form.address,
        }),
      });
      if (!response.ok) throw new Error("Error saving guest house");
      setSuccess("Guest House saved successfully!");
      setForm({ name: "", address: "" }); // Clear form
      await fetchGuestHouses(); // Refresh table
      setTimeout(() => {
        setSuccess("");
        setStep(2); // Move to the next step (Room)
      }, 800);
    } catch (err) {
      setError("Failed to save guest house. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Handler after Room is added, go to Bed step
  const handleRoomAdded = () => {
    setStep(3);
  };

  // Handler after Bed is added, reset to Guest House form & refresh list
  const handleBedAdded = () => {
    setStep(1);
    fetchGuestHouses();
  };

  // Handler for going back from Bed to Room
  const handleBedBack = () => {
    setStep(2);
  };

  // Handle delete guest house
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this guest house?")) return;
    try {
      const response = await fetch(`https://localhost:7040/api/GuestHouse/${id}`, {
        method: "DELETE"
      });
      if (!response.ok) throw new Error("Failed to delete guest house.");
      setSuccess("Guest House deleted successfully!");
      await fetchGuestHouses();
      setTimeout(() => setSuccess(""), 1200);
    } catch (err) {
      setError("Failed to delete guest house.");
      setTimeout(() => setError(""), 1200);
    }
  };

  // Filter guestHouses according to search input (case-insensitive)
  const filteredGuestHouses = guestHouses.filter((gh) =>
    gh.name?.toLowerCase().includes(search.toLowerCase()) ||
    gh.address?.toLowerCase().includes(search.toLowerCase()) ||
    String(gh.id).includes(search)
  );

  return (
    <div className="Booking-Countainer">
      <div className="booking-container">
        <h2 className="form-title">Guest House Master</h2>

        <div className="progress-indicator">
          <div className={`step ${step >= 1 ? "active" : ""}`}>
            <div className="step-number">1</div>
            <div className="step-text">Guest House Details</div>
          </div>
          <div className={`step ${step >= 2 ? "active" : ""}`}>
            <div className="step-number">2</div>
            <div className="step-text">Room/Existing Guest House</div>
          </div>
          <div className={`step ${step >= 3 ? "active" : ""}`}>
            <div className="step-number">3</div>
            <div className="step-text">Bed</div>
          </div>
        </div>

        {step === 1 && (
          <form className="booking-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="Guest House Name"
                  value={form.name}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>
              <div className="form-group">
                <input
                  type="text"
                  id="address"
                  name="address"
                  required
                  placeholder="Address"
                  value={form.address}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>
            </div>
            {error && <div className="form-error">{error}</div>}
            {success && <div className="form-success">{success}</div>}
            <button className="Next-btn" disabled={loading}>
              {loading ? "Saving..." : "Add Guest House"}
            </button>
            <div className="form-row">
              <div className="form-group full-width">
                <input
                  type="text"
                  placeholder="Search"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  style={{width: "100%"}}
                />
              </div>
            </div>
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Address</th>
                  <th>Delete</th>
                </tr>
              </thead>
              <tbody>
                {tableLoading ? (
                  <tr>
                    <td colSpan="4">Loading...</td>
                  </tr>
                ) : filteredGuestHouses.length === 0 ? (
                  <tr>
                    <td colSpan="4">No Guest Houses Found</td>
                  </tr>
                ) : (
                  filteredGuestHouses.map((gh) => (
                    <tr key={gh.id}>
                      <td>{gh.id}</td>
                      <td>{gh.name}</td>
                      <td>{gh.address}</td>
                      <td>
                        <button
                          type="button"
                          className="delete-btn"
                          onClick={() => handleDelete(gh.id)}
                          title="Delete"
                          style={{ background: "none", border: "none", color: "#d11a2a", cursor: "pointer" }}
                        >
                          <FontAwesomeIcon icon={faTrashCan} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </form>
        )}

        {step === 2 && (
          <ExistingGuestHouse onNext={handleRoomAdded} />
        )}

        {step === 3 && (
          <Bed onReset={handleBedAdded} onBack={handleBedBack} />
        )}
      </div>
    </div>
  );
};
export default GuestHouseMaster;