import React, { useEffect, useState } from "react";
import "./PendingRequest.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSquareXmark, faCheck } from "@fortawesome/free-solid-svg-icons";

// Map booking object to BookingRequestDto for API PUT
function mapToBookingRequestDto(booking) {
  return {
    id: booking.id,
    bedId: booking.bedId || booking.bedID || booking.bedNumber,
    roomId: booking.roomId || booking.roomID || booking.roomName,
    guestHouseId: booking.guestHouseId || booking.guestHouseID || booking.guestHouseName,
    userId: booking.userId || booking.userID,
    startDate: booking.startDate,
    endDate: booking.endDate,
    status: "Approved",
  };
}

const PendingRequest = () => {
  const [bookings, setBookings] = useState([]);
  const [filteredBookings, setFilteredBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const [guestHouse, setGuestHouse] = useState("");
  const [room, setRoom] = useState("");
  const [bed, setBed] = useState("");
  const [employeeSearch, setEmployeeSearch] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  useEffect(() => {
    fetch("https://localhost:7040/api/Booking")
      .then((res) => res.json())
      .then((data) => {
        const pending = data.filter((b) => b.status === "Pending");
        setBookings(data);
        setFilteredBookings(pending);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setLoading(false);
      });
  }, []);

  const handleFilter = () => {
    let filtered = bookings.filter((b) => b.status === "Pending");

    if (guestHouse && guestHouse !== "Guest House")
      filtered = filtered.filter((b) => b.guestHouseName === guestHouse);
    if (room && room !== "Room")
      filtered = filtered.filter((b) => String(b.roomName) === room);
    if (bed && bed !== "Bed")
      filtered = filtered.filter((b) => String(b.bedNumber) === bed);
    if (employeeSearch.trim())
      filtered = filtered.filter((b) =>
        b.userFullName?.toLowerCase().includes(employeeSearch.toLowerCase())
      );
    if (checkIn)
      filtered = filtered.filter((b) => b.startDate?.slice(0, 10) === checkIn);
    if (checkOut)
      filtered = filtered.filter((b) => b.endDate?.slice(0, 10) === checkOut);

    setFilteredBookings(filtered);
  };

  const handleReset = () => {
    setGuestHouse("");
    setRoom("");
    setBed("");
    setEmployeeSearch("");
    setCheckIn("");
    setCheckOut("");
    setFilteredBookings(bookings.filter((b) => b.status === "Pending"));
  };

  const handleApprove = async (booking) => {
    const bookingDto = mapToBookingRequestDto(booking);

    if (!bookingDto.bedId || bookingDto.bedId === 0 || bookingDto.bedId === "0") {
      alert("BedId is missing or invalid!");
      return;
    }

    try {
      const res = await fetch(`https://localhost:7040/api/Booking/${booking.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingDto),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed to approve booking");
      }

      setBookings((prev) =>
        prev.map((b) => (b.id === booking.id ? { ...b, status: "Approved" } : b))
      );
      setFilteredBookings((prev) => prev.filter((b) => b.id !== booking.id));
      alert("Booking approved!");
    } catch (err) {
      alert("Approval failed: " + err.message);
    }
  };

  // DELETE handler
  const handleDelete = async (booking) => {
    if (!window.confirm("Are you sure you want to delete this booking?")) return;
    try {
      const res = await fetch(`https://localhost:7040/api/Booking/${booking.id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || "Failed to delete booking");
      }
      setBookings((prev) => prev.filter((b) => b.id !== booking.id));
      setFilteredBookings((prev) => prev.filter((b) => b.id !== booking.id));
      alert("Booking deleted!");
    } catch (err) {
      alert("Delete failed: " + err.message);
    }
  };

  return (
    <div className="my-bookings-container Booking-Container1">
      {/* Filters */}
      <div className="filters">
        <select value={guestHouse} onChange={(e) => setGuestHouse(e.target.value)}>
          <option>Guest House</option>
          <option>GreenLeaf</option>
          <option>Shivam</option>
          <option>Akshar</option>
          <option>PearlStay</option>
        </select>
        <select value={room} onChange={(e) => setRoom(e.target.value)}>
          <option>Room</option>
          <option>101</option>
          <option>102</option>
          <option>103</option>
          <option>104</option>
        </select>
        <select value={bed} onChange={(e) => setBed(e.target.value)}>
          <option>Bed</option>
          <option>401</option>
          <option>402</option>
          <option>403</option>
          <option>404</option>
        </select>
      </div>

      {/* Search + Dates */}
      <div className="date">
        <div className="EmployeeSearch">
          <input
            type="text"
            placeholder="Search Employee"
            className="EmployeeInput"
            value={employeeSearch}
            onChange={(e) => setEmployeeSearch(e.target.value)}
          />
        </div>
        <div className="date-box">
          <label>Check-In</label>
          <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
        </div>
        <div className="date-box">
          <label>Check-Out</label>
          <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} />
        </div>
      </div>

      <div className="btn-3">
        <button onClick={handleFilter}>Filter</button>
        <button onClick={handleReset}>Reset</button>
      </div>

      {/* Table */}
      <table className="bookings-table">
        <thead>
          <tr>
            <th>Sr No</th>
            <th> Name</th>
            <th>Guest House</th>
            <th>Location</th>
            <th>Check-In</th>
            <th>Check-Out</th>
            <th>Room No</th>
            <th>Bed No</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr><td colSpan="10">Loading...</td></tr>
          ) : filteredBookings.length === 0 ? (
            <tr><td colSpan="10">No pending bookings found.</td></tr>
          ) : (
            filteredBookings.map((booking, idx) => (
              <tr key={booking.id}>
                <td>{idx + 1}</td>
                <td>{booking.userFullName}</td>
                <td>{booking.guestHouseName}</td>
                <td>{booking.address}</td>
                <td>{new Date(booking.startDate).toLocaleDateString()}</td>
                <td>{new Date(booking.endDate).toLocaleDateString()}</td>
                <td>{booking.roomName}</td>
                <td>{booking.bedNumber}</td>
                <td>{booking.status}</td>
                <td className="actions">
                  <span className="edit-icon" onClick={() => handleApprove(booking)} title="Approve">
                    <FontAwesomeIcon icon={faCheck} />
                  </span>
                  <span className="delete-icon" onClick={() => handleDelete(booking)} title="Reject/Delete">
                    <FontAwesomeIcon icon={faSquareXmark} />
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default PendingRequest;