import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Pages/Login/Login";
import UserPenal from "./Pages/Login/User/UserPenal";
import AdminPanel from "./Pages/Login/Admin/AdminPanel";
import DashBoard from "./Pages/Login/Admin/AdminComponent/DashBoard/DashBoard";
import ReservationList from "./Pages/Login/Admin/AdminComponent/Reservation/ReservationList";
import GuestHouseMaster from "./Pages/Login/Admin/AdminComponent/GuestHouseMaster/GuestHouseMaster";
import PendingRequest from "./Pages/Login/Admin/AdminComponent/PendingRequest/PendingRequest";
import MyBookings from "./Pages/Login/Admin/AdminComponent/Reports/MyBookings";
import PrivateRoute from "./PrivateRoute";

function App() {
  return (
    <Router>
      <Routes>
        {/* Public route */}
        <Route path="/" element={<Login />} />

        {/* Protected User Routes */}
        <Route
          path="/userPanel"
          element={
            <PrivateRoute allowedRoles={["User"]}>
              <UserPenal />
            </PrivateRoute>
          }
        />
        <Route
          path="/Booking"
          element={
            <PrivateRoute allowedRoles={["User"]}>
              <UserPenal />
            </PrivateRoute>
          }
        />
        <Route
          path="/MyBooking"
          element={
            <PrivateRoute allowedRoles={["User"]}>
              <UserPenal />
            </PrivateRoute>
          }
        />

        {/* Protected Admin Routes */}
        <Route
          path="/AdminPanel"
          element={
            <PrivateRoute allowedRoles={["Admin"]}>
              <AdminPanel />
            </PrivateRoute>
          }
        >
          <Route index element={<DashBoard />} />
          <Route path="dashboard" element={<DashBoard />} />
          <Route path="booking" element={<ReservationList />} />
          <Route path="PendingRequest" element={<PendingRequest />} />
          <Route path="guesthouse" element={<GuestHouseMaster />} />
          <Route path="mybooking" element={<MyBookings />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
