import React, { useState, useEffect, useCallback } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrashCan } from "@fortawesome/free-solid-svg-icons";

const Bed = ({ onReset, onBack }) => {
  const [bedNumber, setBedNumber] = useState("");
  const [roomId, setRoomId] = useState("");
  const [beds, setBeds] = useState([]);
  const [loading, setLoading] = useState(false); // For add/delete
  const [tableLoading, setTableLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");
  // Optionally, fetch room options from API:
  // const [roomOptions, setRoomOptions] = useState([]);
  const bedOptions = ["801", "802", "803", "804"];
  const roomOptions = ["1", "2", "3", "4", "5"];
  
  // Uncomment to fetch room options dynamically
  /*
  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await fetch("https://localhost:7040/api/Room");
        if (res.ok) {
          const data = await res.json();
          setRoomOptions(data.map(r => r.id.toString()));
        }
      } catch {}
    };
    fetchRooms();
  }, []);
  */

  // Fetch all beds from API
  const fetchBeds = useCallback(async () => {
    setTableLoading(true);
    try {
      const response = await fetch("https://localhost:7040/api/Bed");
      if (!response.ok) throw new Error("Failed to fetch beds.");
      const data = await response.json();
      setBeds(data);
    } catch (err) {
      setError("Could not load bed data.");
    } finally {
      setTableLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBeds();
  }, [fetchBeds]);

  // Add bed
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    if (!bedNumber || !roomId) {
      setError("Please select both Bed Number and Room.");
      setLoading(false);
      return;
    }

    const payload = {
      bedNumber: bedNumber,
      roomId: Number(roomId)
    };

    try {
      const response = await fetch("https://localhost:7040/api/Bed", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!response.ok) {
        let msg = "Failed to save bed.";
        try {
          const errData = await response.json();
          if (errData && errData.message) msg += ` ${errData.message}`;
        } catch {}
        throw new Error(msg);
      }
      setSuccess("Bed saved successfully!");
      setBedNumber("");
      setRoomId("");
      await fetchBeds();
      setTimeout(() => {
        setSuccess("");
        if (onReset) onReset();
      }, 900);
    } catch (err) {
      setError(err.message || "Failed to save bed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Delete bed
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this bed?")) return;
    setLoading(true);
    try {
      const response = await fetch(`https://localhost:7040/api/Bed/${id}`, {
        method: "DELETE"
      });
      if (!response.ok) throw new Error("Failed to delete bed.");
      setSuccess("Bed deleted successfully!");
      await fetchBeds();
      setTimeout(() => setSuccess(""), 1200);
    } catch (err) {
      setError("Failed to delete bed.");
      setTimeout(() => setError(""), 1200);
    } finally {
      setLoading(false);
    }
  };

  // Filter beds according to search input (case-insensitive)
  const filteredBeds = beds.filter((bed) =>
    (bed.bedNumber && bed.bedNumber.toString().toLowerCase().includes(search.toLowerCase())) ||
    String(bed.id).includes(search) ||
    (bed.roomId && String(bed.roomId).includes(search))
  );

  // Reset form fields and status
  const handleReset = () => {
    setBedNumber("");
    setRoomId("");
    setError("");
    setSuccess("");
    if (onReset) onReset();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <select
            name="bedNumber"
            id="bedNumber"
            value={bedNumber}
            onChange={e => setBedNumber(e.target.value)}
            required
          >
            <option value="" disabled hidden>
              Beds Number
            </option>
            {bedOptions.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <select
            name="roomId"
            id="roomId"
            value={roomId}
            onChange={e => setRoomId(e.target.value)}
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
      </div>
      {error && <div className="form-error">{error}</div>}
      {success && <div className="form-success">{success}</div>}
      <div className="Master-BTN">
        <button type="submit" disabled={loading}>{loading ? "Saving..." : "Add Bed"}</button>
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
              <th>Bed Number</th>
              <th>Room ID</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {tableLoading ? (
              <tr>
                <td colSpan="4">Loading...</td>
              </tr>
            ) : filteredBeds.length === 0 ? (
              <tr>
                <td colSpan="4">No Beds Found</td>
              </tr>
            ) : (
              filteredBeds.map((bed) => (
                <tr key={bed.id}>
                  <td>{bed.id}</td>
                  <td>{bed.bedNumber}</td>
                  <td>{bed.roomId}</td>
                  <td>
                    <button
                      type="button"
                      className="delete-btn"
                      onClick={() => handleDelete(bed.id)}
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

export default Bed;