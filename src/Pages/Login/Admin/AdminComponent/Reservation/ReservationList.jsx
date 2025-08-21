import React, { useState, useEffect } from "react";
import "./ReservationList.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPenToSquare, faSquareXmark } from "@fortawesome/free-solid-svg-icons";

const ReservationList = () => {
  const [showForm, setShowForm] = useState(false);
  const [reservations, setReservations] = useState([]);
  const [filteredReservations, setFilteredReservations] = useState([]);
  const [selectedReservation, setSelectedReservation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [filters, setFilters] = useState({
    guestHouse: "",
    bedNumber: "",
    status: "",
    checkIn: "",
    checkOut: "",
  });

  const [editForm, setEditForm] = useState({
    userFullName: "",
    guestHouseName: "",
    startDate: "",
    endDate: "",
    roomNumber: "",
    bedNumber: "",
    status: "",
  });

  const fetchReservations = () => {
    fetch("https://localhost:7040/api/Booking")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch reservations");
        return res.json();
      })
      .then((data) => {
        setReservations(data);
        setFilteredReservations(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const handleEdit = (reservation) => {
    setSelectedReservation(reservation);
    setEditForm({
      userFullName: reservation.userFullName || "",
      guestHouseName: reservation.guestHouseName || "",
      startDate: reservation.startDate?.split("T")[0] || "",
      endDate: reservation.endDate?.split("T")[0] || "",
      roomNumber: reservation.roomNumber || "",
      bedNumber: reservation.bedNumber || "",
      status: reservation.status || "",
    });
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setSelectedReservation(null);
  };

  const handleEditFormChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    const updatedReservation = { ...selectedReservation, ...editForm };

    try {
      const response = await fetch(
        `https://localhost:7040/api/Booking/${selectedReservation.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedReservation),
        }
      );

      if (!response.ok) throw new Error("Failed to update reservation");

      fetchReservations();
      setShowForm(false);
      setSelectedReservation(null);
    } catch (error) {
      console.error("Update failed:", error.message);
      alert("Failed to update. Please try again.");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this reservation?");
    if (!confirmDelete) return;

    try {
      const response = await fetch(`https://localhost:7040/api/Booking/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Failed to delete reservation");

      setReservations((prev) => prev.filter((res) => res.id !== id));
      setFilteredReservations((prev) => prev.filter((res) => res.id !== id));
      alert("Reservation deleted successfully!");
    } catch (error) {
      console.error("Delete error:", error.message);
      alert("Failed to delete reservation.");
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const applyFilters = () => {
    const guestHouseFilter = filters.guestHouse.trim().toLowerCase();
    const bedNumberFilter = filters.bedNumber.trim();
    const statusFilter = filters.status.trim().toLowerCase();
    const checkInFilter = filters.checkIn;
    const checkOutFilter = filters.checkOut;

    const filtered = reservations.filter((res) => {
      const resGuestHouse = res.guestHouseName?.toLowerCase() || "";
      const resBedNumber = res.bedNumber?.toString() || "";
      const resStatus = res.status?.toLowerCase() || "";
      const resStartDate = res.startDate?.split("T")[0] || "";
      const resEndDate = res.endDate?.split("T")[0] || "";

      const matchGuestHouse = guestHouseFilter ? resGuestHouse === guestHouseFilter : true;
      const matchBedNumber = bedNumberFilter ? resBedNumber === bedNumberFilter : true;
      const matchStatus = statusFilter ? resStatus === statusFilter : true;
      const matchCheckIn = checkInFilter ? resStartDate >= checkInFilter : true;
      const matchCheckOut = checkOutFilter ? resEndDate <= checkOutFilter : true;

      return matchGuestHouse && matchBedNumber && matchStatus && matchCheckIn && matchCheckOut;
    });

    setFilteredReservations(filtered);
  };

  const resetFilters = () => {
    setFilters({
      guestHouse: "",
      bedNumber: "",
      status: "",
      checkIn: "",
      checkOut: "",
    });
    setFilteredReservations(reservations);
  };

  return (
    <div className="my-bookings-container Booking-Countainer">
      <div>
        <div className="filters">
          <select name="guestHouse" value={filters.guestHouse} onChange={handleFilterChange}>
            <option value="">Guest House</option>
            <option value="Shivam">Shivam</option>
            <option value="GreenLeaf">GreenLeaf</option>
            <option value="BlueMoon">BlueMoon</option>
          </select>
          <select name="bedNumber" value={filters.bedNumber} onChange={handleFilterChange}>
            <option value="">Bed</option>
            <option value="101">101</option>
            <option value="102">102</option>
            <option value="103">103</option>
            <option value="104">104</option>
          </select>
          <select name="status" value={filters.status} onChange={handleFilterChange}>
            <option value="">Status</option>
            <option value="Approved">Approved</option>
            <option value="Pending">Pending</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        <div className="date">
          <div className="date-box">
            <label>Check-In</label>
            <input type="date" name="checkIn" value={filters.checkIn} onChange={handleFilterChange} />
          </div>
          <div className="date-box">
            <label>Check-Out</label>
            <input type="date" name="checkOut" value={filters.checkOut} onChange={handleFilterChange} />
          </div>
        </div>

        <div className="btn-2">
          <button onClick={applyFilters}>Filter</button>
          <button onClick={resetFilters}>Reset</button>
        </div>
      </div>

      {loading && <p>Loading reservations...</p>}
      {error && <p className="error">{error}</p>}

      <table className="bookings-table Booking-table1">
        <thead>
          <tr>
            <th>Sr No</th>
            <th>User Name</th>
            <th>Guest House</th>
            <th>Check-In</th>
            <th>Check-Out</th>
            <th>Bed No</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredReservations.length === 0 && !loading ? (
            <tr>
              <td colSpan="8">No reservations found.</td>
            </tr>
          ) : (
            filteredReservations.map((reservation, idx) => (
              <tr key={reservation.id || idx}>
                <td>{idx + 1}</td>
                <td>{reservation.userFullName}</td>
                <td>{reservation.guestHouseName}</td>
                <td>{reservation.startDate?.split("T")[0]}</td>
                <td>{reservation.endDate?.split("T")[0]}</td>
                <td>{reservation.bedNumber}</td>
                <td>{reservation.status}</td>
                <td className="actions">
                  <span className="edit" onClick={() => handleEdit(reservation)}>
                    <FontAwesomeIcon icon={faPenToSquare} />
                  </span>
                  <span className="delete" onClick={() => handleDelete(reservation.id)}>
                    <FontAwesomeIcon icon={faSquareXmark} />
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {showForm && (
        <div className="edit-form-container">
          <h3>Edit Reservation</h3>
          <form onSubmit={handleUpdateSubmit} className="edit-form">
            <div>
              <label>User Name:</label>
              <input
                type="text"
                name="userFullName"
                value={editForm.userFullName}
                onChange={handleEditFormChange}
              />
            </div>
            <div>
              <label>Guest House:</label>
              <input
                type="text"
                name="guestHouseName"
                value={editForm.guestHouseName}
                onChange={handleEditFormChange}
              />
            </div>
            <div>
              <label>Check-In:</label>
              <input type="date" name="startDate" value={editForm.startDate} onChange={handleEditFormChange} />
            </div>
            <div>
              <label>Check-Out:</label>
              <input type="date" name="endDate" value={editForm.endDate} onChange={handleEditFormChange} />
            </div>
            <div>
              <label>Bed No:</label>
              <input type="text" name="bedNumber" value={editForm.bedNumber} onChange={handleEditFormChange} />
            </div>
            <div>
              <label>Status:</label>
              <select name="status" value={editForm.status} onChange={handleEditFormChange}>
                <option value="Approved">Approved</option>
                <option value="Pending">Pending</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
            <div className="edit-form-buttons">
              <button type="submit">Update</button>
              <button type="button" onClick={handleCancel}>Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default ReservationList;
