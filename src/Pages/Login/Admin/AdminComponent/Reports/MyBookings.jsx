import React, { useEffect, useState } from "react";
import "./MyBookings.css";

const locationOptions = ["Mehsana", "Ahemdabad", "Baroda", "Surat", "Patan"];
const guestHouseOptions = [
  { id: 1, name: "Shivam" },
  { id: 2, name: "GreenLeaf" },
  { id: 3, name: "Akshar" },
  { id: 4, name: "PearlStay" },
];
const statusOptions = [
  { id: 1, name: "Pending" },
  { id: 2, name: "Approved" },
  { id: 3, name: "Rejected" },
  { id: 4, name: "Completed" },
];

// Helper to get guest house name by id
const getGuestHouseNameById = (id) => {
  const found = guestHouseOptions.find((gh) => String(gh.id) === String(id));
  return found ? found.name : "";
};
// Helper to get status name by id
const getStatusNameById = (id) => {
  const found = statusOptions.find((s) => String(s.id) === String(id));
  return found ? found.name : "";
};

const formatExportDate = (d) => {
  // Format as M/D/YYYY for export API (or adjust to your API's needs)
  if (!d) return "";
  const date = new Date(d);
  return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
};

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Filter states
  const [location, setLocation] = useState("");
  const [guestHouse, setGuestHouse] = useState("");
  const [status, setStatus] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  // Store the last-applied filters for export
  const [appliedFilters, setAppliedFilters] = useState({
    location: "",
    guestHouse: "",
    status: "",
    checkIn: "",
    checkOut: ""
  });

  // Table data that matches last-applied filters
  const [filteredBookings, setFilteredBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await fetch("https://localhost:7040/api/Booking");
        if (!response.ok) throw new Error("Failed to fetch bookings.");
        const data = await response.json();
        setBookings(data);
        setFilteredBookings(data); // show all initially
        setAppliedFilters({
          location: "",
          guestHouse: "",
          status: "",
          checkIn: "",
          checkOut: ""
        });
      } catch (err) {
        setError("Could not load booking data.");
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  // Filtering logic with date overlap
  const filterBookings = (bookingsToFilter, filters) => {
    return bookingsToFilter.filter((booking) => {
      if (filters.location && booking.address !== filters.location && booking.location !== filters.location)
        return false;
      if (
        filters.guestHouse &&
        String(booking.guestHouseId) !== filters.guestHouse &&
        booking.guestHouseName !== getGuestHouseNameById(filters.guestHouse)
      )
        return false;
      if (
        filters.status &&
        String(booking.statusId || booking.status) !== filters.status &&
        booking.status !== getStatusNameById(filters.status)
      )
        return false;

      // Date overlap logic
      if (filters.checkIn || filters.checkOut) {
        const bStart = booking.startDate ? new Date(booking.startDate) : null;
        const bEnd = booking.endDate ? new Date(booking.endDate) : null;
        const fStart = filters.checkIn ? new Date(filters.checkIn) : null;
        const fEnd = filters.checkOut ? new Date(filters.checkOut) : null;

        if (!bStart || !bEnd) return false;

        // Show only bookings that overlap with the filter interval
        if (fStart && bEnd < fStart) return false;
        if (fEnd && bStart > fEnd) return false;
      }

      return true;
    });
  };

  const handleFilter = () => {
    const filters = {
      location,
      guestHouse,
      status,
      checkIn,
      checkOut
    };
    setAppliedFilters(filters);
    setFilteredBookings(filterBookings(bookings, filters));
  };

  const handleReset = () => {
    setLocation("");
    setGuestHouse("");
    setStatus("");
    setCheckIn("");
    setCheckOut("");
    setError("");
    setAppliedFilters({
      location: "",
      guestHouse: "",
      status: "",
      checkIn: "",
      checkOut: ""
    });
    setFilteredBookings(bookings);
  };

  // Export handler -- uses appliedFilters (not current input)!
  const handleExport = async () => {
    setError("");
    const params = new URLSearchParams();
    if (appliedFilters.location) params.append("address", appliedFilters.location);
    if (appliedFilters.guestHouse) params.append("guestHouseName", getGuestHouseNameById(appliedFilters.guestHouse));
    if (appliedFilters.status) params.append("status", getStatusNameById(appliedFilters.status));
    if (appliedFilters.checkIn) params.append("startDate", formatExportDate(appliedFilters.checkIn));
    if (appliedFilters.checkOut) params.append("endDate", formatExportDate(appliedFilters.checkOut));

    const url = `https://localhost:7040/api/Booking/export?${params.toString()}`;

    try {
      const response = await fetch(url, { method: "GET" });
      if (!response.ok) {
        // Try to read error message from backend
        let errMsg = "Failed to export bookings.";
        try {
          const text = await response.text();
          errMsg += ` Server says: ${text}`;
        } catch {}
        throw new Error(errMsg);
      }
      const disposition = response.headers.get("content-disposition");
      let filename = "bookings_export.xlsx";
      if (disposition && disposition.indexOf("filename=") !== -1) {
        filename = disposition.split("filename=")[1].replace(/"/g, "").trim();
      }

      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = downloadUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(downloadUrl);
    } catch (err) {
      setError("Export failed. " + (err.message || ""));
    }
  };

  return (
    <div className="my-bookings-container">
      <div className="filters filter-2">
        <select value={location} onChange={e => setLocation(e.target.value)}>
          <option value="">Location</option>
          {locationOptions.map(loc => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select>
        <select value={guestHouse} onChange={e => setGuestHouse(e.target.value)}>
          <option value="">Guest House</option>
          {guestHouseOptions.map(gh => (
            <option key={gh.id} value={gh.id}>{gh.name}</option>
          ))}
        </select>
        <select value={status} onChange={e => setStatus(e.target.value)}>
          <option value="">Status</option>
          {statusOptions.map(s => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
      </div>
      <div>
        <div className="ReportDate">
          <div className="date-box">
            <label>Check-In</label>
            <input
              type="date"
              value={checkIn}
              onChange={e => setCheckIn(e.target.value)}
              placeholder="Search All"
            />
          </div>
          <div className="date-box">
            <label>Check-Out</label>
            <input
              type="date"
              value={checkOut}
              onChange={e => setCheckOut(e.target.value)}
              placeholder="Search All"
            />
          </div>
        </div>
        <div className="report-btn">
          <button className="report-btn-first" type="button" onClick={handleFilter}>
            Filter
          </button>
          <button className="report-btn-second" type="button" onClick={handleReset}>
            Reset
          </button>
          <button className="report-btn-third" type="button" onClick={handleExport}>
            Export
          </button>
        </div>
      </div>
      {error && <div className="form-error">{error}</div>}
      <table className="bookings-table">
        <thead>
          <tr>
            <th>Sr No</th>
            <th>Employee Name</th>
            <th>Guest House</th>
            <th>Location</th>
            <th>Check-In</th>
            <th>Check-Out</th>
            <th>Room No</th>
            <th>Bed No</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr><td colSpan="10">Loading...</td></tr>
          ) : filteredBookings.length === 0 ? (
            <tr><td colSpan="10">No bookings found.</td></tr>
          ) : (
            filteredBookings.map((booking, idx) => (
              <tr key={booking.id || idx}>
                <td>{idx + 1}</td>
                <td>{booking.userFullName}</td>
                <td>{booking.guestHouseName}</td>
                <td>{booking.address || booking.location}</td>
                <td>{booking.startDate ? new Date(booking.startDate).toLocaleDateString() : ""}</td>
                <td>{booking.endDate ? new Date(booking.endDate).toLocaleDateString() : ""}</td>
                <td>{booking.roomName}</td>
                <td>{booking.bedNumber}</td>
                <td>{booking.status}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default MyBookings;