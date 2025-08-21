import React, { useState, useEffect } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  // 🛡️ If token exists, redirect away from login page
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const tokenPayload = JSON.parse(atob(token.split(".")[1]));
        const role = tokenPayload.role;

        if (role === "Admin") {
          navigate("/AdminPanel");
        } else if (role === "User") {
          navigate("/userPanel");
        }
      } catch (err) {
        console.error("Invalid token format", err);
        localStorage.removeItem("token"); // Invalid token, remove it
      }
    }
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      alert("Please enter username and password");
      return;
    }

    try {
      const payload = {
        nameOrEmail: username,
        password: password,
      };

      const response = await fetch("https://localhost:7040/api/User/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok && data.token) {
        localStorage.setItem("token", data.token);

        // Decode JWT
        const tokenPayload = JSON.parse(atob(data.token.split(".")[1]));
        const role = tokenPayload.role;

        console.log("Logged in as:", role);

        if (role === "Admin") {
          navigate("/AdminPanel");
        } else if (role === "User") {
          navigate("/userPanel");
        } else {
          alert("Unknown role: " + role);
        }
      } else {
        alert(data.errorMessage || "Login failed.");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Error occurred during login.");
    }
  };

  return (
    <div className="main">
      <div className="login-container">
        <div className="login-box">
          <h2>Welcome to GUEST HOUSE</h2>
          <form onSubmit={handleLogin}>
            <input
              type="text"
              placeholder="Username or Email*"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password*"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <div className="options">
              <label className="label">
                <input
                  className="checkbox"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  required
                />
                Remember Me
              </label>
            </div>
            <button className="login-btn" type="submit">
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
