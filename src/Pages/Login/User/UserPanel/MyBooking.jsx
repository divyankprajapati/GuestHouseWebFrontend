import React, { useState, useEffect } from "react";
import "./MyBooking.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPenToSquare, faSquareXmark } from "@fortawesome/free-solid-svg-icons";

const Mybooking = () => {
  const [showForm, setShowForm] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBookingId, setSelectedBookingId] = useState(null);
  const [guestHouses, setGuestHouses] = useState([]);
  const [editFormData, setEditFormData] = useState({
    guestHouseId: "",
    address: "",
    roomId: "",
    bedId: "",
    startDate: "",
    endDate: "",
    purpose: "",
    status: "",
    gender: "",
  });

  const [filterGuestHouse, setFilterGuestHouse] = useState("");
  const [filterLocation, setFilterLocation] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

  useEffect(() => {
    fetchBookings();
    fetchGuestHouses();
  }, []);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://localhost:7040/api/Booking");
      const data = await res.json();
      setBookings(data);
    } catch (err) {
      console.error("Failed to fetch bookings:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchGuestHouses = async () => {
    try {
      const res = await fetch("https://localhost:7040/api/GuestHouse");
      const data = await res.json();
      setGuestHouses(data);
    } catch (err) {
      console.error("Failed to fetch guest houses:", err);
    }
  };

  const handleEditClick = async (bookingId) => {
    try {
      const res = await fetch(`https://localhost:7040/api/Booking/${bookingId}`);
      if (!res.ok) {
        alert("Failed to fetch booking details.");
        return;
      }
      const booking = await res.json();
      setSelectedBookingId(bookingId);
      setEditFormData({
        guestHouseId: booking.guestHouseId || "",
        address: booking.address || "",
        roomId: booking.roomId || "",
        bedId: booking.bedId || "",
        startDate: booking.startDate ? booking.startDate.slice(0, 10) : "",
        endDate: booking.endDate ? booking.endDate.slice(0, 10) : "",
        purpose: booking.purpose || "",
        status: booking.status || "",
        gender: booking.gender || "",
      });
      setShowForm(true);
    } catch (err) {
      console.error("Error loading booking:", err);
    }
  };

  const handleDeleteClick = async (bookingId) => {
    if (!window.confirm("Are you sure you want to delete this booking?")) return;
    try {
      const res = await fetch(`https://localhost:7040/api/Booking/${bookingId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        alert("Booking deleted successfully!");
        fetchBookings();
      } else {
        alert("Failed to delete booking.");
      }
    } catch (err) {
      alert("Error occurred while deleting booking.");
      console.error("Delete error:", err);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      guestHouseId: Number(editFormData.guestHouseId),
      address: editFormData.address,
      roomId: Number(editFormData.roomId),
      bedId: Number(editFormData.bedId),
      startDate: editFormData.startDate,
      endDate: editFormData.endDate,
      purpose: editFormData.purpose,
      status: editFormData.status, // Status unchanged
      gender: editFormData.gender,
    };

    try {
      const response = await fetch(
        `https://localhost:7040/api/Booking/${selectedBookingId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      if (response.ok) {
        alert("Booking updated successfully!");
        setShowForm(false);
        setSelectedBookingId(null);
        fetchBookings();
      } else {
        let errorText = "";
        try {
          errorText = await response.text();
        } catch {}
        alert("Failed to update booking. " + errorText);
      }
    } catch (err) {
      console.error("Error updating booking:", err);
      alert("Error occurred while updating booking.");
    }
  };

  // FILTER FIX: Use includes() with toLowerCase() to check substring
  const filteredBookings = bookings.filter((booking) => {
    const guestHouseName =
      guestHouses.find((g) => g.id === booking.guestHouseId)?.name || "";
    const matchesGuestHouse =
      !filterGuestHouse || guestHouseName === filterGuestHouse;
    const matchesLocation =
      !filterLocation ||
      (booking.address &&
        booking.address.toLowerCase().includes(filterLocation.toLowerCase()));
    const matchesStatus = !filterStatus || booking.status === filterStatus;
    return matchesGuestHouse && matchesLocation && matchesStatus;
  });

  return (
    <div className="my-bookings-container">
      <h1 className="heading">My Bookings</h1>

      {showForm && (
        <div className="form-container">
          <h4 className="mb-4">Update Booking</h4>
          <form onSubmit={handleFormSubmit}>
            <label>
              Guest House:
              <select
                name="guestHouseId"
                value={editFormData.guestHouseId}
                onChange={handleInputChange}
                required
                className="form-select"
              >
                <option value="">Select guest house</option>
                {guestHouses.map((house) => (
                  <option key={house.id} value={house.id}>
                    {house.name}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Address:
              <input
                type="text"
                name="address"
                value={editFormData.address}
                onChange={handleInputChange}
                required
                className="form-control"
              />
            </label>

            <label>
              Room No:
              <input
                type="number"
                name="roomId"
                value={editFormData.roomId}
                onChange={handleInputChange}
                required
                className="form-control"
              />
            </label>

            <label>
              Bed No:
              <input
                type="number"
                name="bedId"
                value={editFormData.bedId}
                onChange={handleInputChange}
                required
                className="form-control"
              />
            </label>

            <label>
              Check-In Date:
              <input
                type="date"
                name="startDate"
                value={editFormData.startDate}
                onChange={handleInputChange}
                required
                className="form-control"
              />
            </label>

            <label>
              Check-Out Date:
              <input
                type="date"
                name="endDate"
                value={editFormData.endDate}
                onChange={handleInputChange}
                required
                className="form-control"
              />
            </label>

            <label>
              Purpose:
              <input
                type="text"
                name="purpose"
                value={editFormData.purpose}
                onChange={handleInputChange}
                className="form-control"
              />
            </label>

            <label>
              Status:
              <select
                name="status"
                value={editFormData.status}
                disabled
                className="form-select"
              >
                <option value="">Select status</option>
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </label>

            <label>
              Gender:
              <select
                name="gender"
                value={editFormData.gender}
                onChange={handleInputChange}
                required
                className="form-select"
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </label>

            <button type="submit" className="btn-save">
              Update Booking
            </button>
            <button
              type="button"
              className="btn-cancel"
              onClick={() => {
                setShowForm(false);
                setSelectedBookingId(null);
              }}
              style={{ marginLeft: "10px" }}
            >
              Cancel
            </button>
          </form>
        </div>
      )}

      <div className="filters">
        <select onChange={(e) => setFilterGuestHouse(e.target.value)}>
          <option value="">Guest House</option>
          {guestHouses.map((g) => (
            <option key={g.id} value={g.name}>
              {g.name}
            </option>
          ))}
        </select>

        <select onChange={(e) => setFilterLocation(e.target.value)}>
          <option value="">Location</option>
          <option value="Ahmedabad">Ahmedabad</option>
          <option value="Mehsana">Mehsana</option>
          <option value="Baroda">Baroda</option>
          <option value="Surat">Surat</option>
        </select>

        <select onChange={(e) => setFilterStatus(e.target.value)}>
          <option value="">Status</option>
          <option value="Approved">Approved</option>
          <option value="Pending">Pending</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {loading ? (
        <div>Loading...</div>
      ) : (
        <table className="bookings-table">
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Guest House</th>
              <th>Location</th>
              <th>Room No</th>
              <th>Bed No</th>
              <th>Check-In</th>
              <th>Check-Out</th>
              <th>Purpose</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBookings.length === 0 ? (
              <tr>
                <td colSpan="10" style={{ textAlign: "center" }}>
                  No bookings found.
                </td>
              </tr>
            ) : (
              filteredBookings.map((booking) => (
                <tr key={booking.id || booking.bookingId}>
                  <td>{booking.id || booking.bookingId}</td>
                  <td>
                    {guestHouses.find((g) => g.id === booking.guestHouseId)?.name ||
                      ""}
                  </td>
                  <td>{booking.address}</td>
                  <td>{booking.roomId}</td>
                  <td>{booking.bedId}</td>
                  <td>{booking.startDate?.slice(0, 10)}</td>
                  <td>{booking.endDate?.slice(0, 10)}</td>
                  <td>{booking.purpose}</td>
                  <td>{booking.status}</td>
                  <td className="actions">
                    <span
                      className="edit"
                      onClick={() =>
                        handleEditClick(booking.id || booking.bookingId)
                      }
                    >
                      <FontAwesomeIcon icon={faPenToSquare} />
                    </span>
                    <span
                      className="delete"
                      onClick={() =>
                        handleDeleteClick(booking.id || booking.bookingId)
                      }
                    >
                      <FontAwesomeIcon icon={faSquareXmark} />
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Mybooking;
