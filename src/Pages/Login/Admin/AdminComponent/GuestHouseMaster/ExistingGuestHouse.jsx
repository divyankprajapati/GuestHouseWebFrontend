import React, { useState, useEffect, useCallback } from "react";
import "./ExistingGuestHouse.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrashCan } from "@fortawesome/free-solid-svg-icons";

const guestHouseMap = {
  1: "BlueMoon",
  2: "Shivam",
  3: "GreenLeaf",
  4: "PearlStay"
};

const ExistingGuestHouse = ({ onNext }) => {
  const [roomName, setRoomName] = useState("");
  const [guestHouseId, setGuestHouseId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [rooms, setRooms] = useState([]);
  const [tableLoading, setTableLoading] = useState(false);
  const [search, setSearch] = useState("");

  // Example options for select (can be dynamic if needed)
  const guestHouseOptions = [
    { id: 1, name: "BlueMoon" },
    { id: 2, name: "Shivam" },
    { id: 3, name: "GreenLeaf" },
    { id: 4, name: "PearlStay" }
  ];
  const roomOptions = ["10", "20", "30", "40"];

  // Fetch all rooms from API
  const fetchRooms = useCallback(async () => {
    setTableLoading(true);
    try {
      const response = await fetch("https://localhost:7040/api/Room");
      if (!response.ok) throw new Error("Failed to fetch rooms.");
      const data = await response.json();
      setRooms(data);
    } catch (err) {
      setError("Could not load room data.");
    } finally {
      setTableLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRooms();
  }, [fetchRooms]);

  // Add room
  const handleAddRoom = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    if (!roomName || !guestHouseId) {
      setError("Please select both Room and Guest House.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("https://localhost:7040/api/Room", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: roomName,
          guestHouseId: parseInt(guestHouseId, 10)
        })
      });
      if (!response.ok) throw new Error("Failed to save room.");
      setSuccess("Room saved successfully!");
      setRoomName("");
      setGuestHouseId("");
      await fetchRooms();
      setTimeout(() => {
        setSuccess("");
        onNext();
      }, 900);
    } catch (err) {
      setError("Failed to save room. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Delete room
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this room?")) return;
    try {
      const response = await fetch(`https://localhost:7040/api/Room/${id}`, {
        method: "DELETE"
      });
      if (!response.ok) throw new Error("Failed to delete room.");
      setSuccess("Room deleted successfully!");
      await fetchRooms();
      setTimeout(() => setSuccess(""), 1200);
    } catch (err) {
      setError("Failed to delete room.");
      setTimeout(() => setError(""), 1200);
    }
  };

  // Filter rooms according to search input (case-insensitive)
  const filteredRooms = rooms.filter((room) =>
    (room.name && room.name.toLowerCase().includes(search.toLowerCase())) ||
    String(room.id).includes(search) ||
    (room.guestHouseName && room.guestHouseName.toLowerCase().includes(search.toLowerCase())) ||
    (guestHouseMap[room.guestHouseId] && guestHouseMap[room.guestHouseId].toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <form onSubmit={handleAddRoom}>
      <div className="form-row">
        <div className="form-group">
          <select
            name="roomName"
            id="roomName"
            value={roomName}
            onChange={e => setRoomName(e.target.value)}
            required
          >
            <option value="" disabled hidden>
              Select Room
            </option>
            {roomOptions.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <select
            name="guestHouseId"
            id="guestHouseId"
            value={guestHouseId}
            onChange={e => setGuestHouseId(e.target.value)}
            required
          >
            <option value="" disabled hidden>
              Select Guest House
            </option>
            {guestHouseOptions.map((gh) => (
              <option key={gh.id} value={gh.id}>{gh.name}</option>
            ))}
          </select>
        </div>
      </div>
      {error && <div className="form-error">{error}</div>}
      {success && <div className="form-success">{success}</div>}
      <div className="Master-BTN">
        <button type="submit" disabled={loading}>{loading ? "Saving..." : "Add Room"}</button>
      </div>
      <div>
        <div className="form-row">
          <div className="form-group full-width">
            <input
              type="text"
              placeholder="Search"
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ width: "100%" }}
            />
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Room Name</th>
              <th>Guest House</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {tableLoading ? (
              <tr>
                <td colSpan="4">Loading...</td>
              </tr>
            ) : filteredRooms.length === 0 ? (
              <tr>
                <td colSpan="4">No Rooms Found</td>
              </tr>
            ) : (
              filteredRooms.map((room) => (
                <tr key={room.id}>
                  <td>{room.id}</td>
                  <td>{room.name}</td>
                  <td>{room.guestHouseName || guestHouseMap[room.guestHouseId] || room.guestHouseId}</td>
                  <td>
                    <button
                      type="button"
                      className="delete-btn"
                      onClick={() => handleDelete(room.id)}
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
      </div>
    </form>
  );
};

export default ExistingGuestHouse;