import { useState } from "react";
import API from "./services/api";
import "./login.css";

import {
  Users,
  CalendarCheck,
  ChartNoAxesCombined,
  ShieldCheck,
  UserRound,
  LockKeyhole,
  ArrowRight,
} from "lucide-react";

import "./login.css";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      // JWT Login API
      const response = await API.post("token/", {
        username: username.trim(),
        password,
      });

      // Check token response
      if (!response.data.access || !response.data.refresh) {
        throw new Error("JWT tokens were not received.");
      }

      // Save tokens
      localStorage.setItem(
        "access_token",
        response.data.access
      );

      localStorage.setItem(
        "refresh_token",
        response.data.refresh
      );

      // Verify token saved without displaying its value
      console.log(
        "Access Token Saved:",
        Boolean(localStorage.getItem("access_token"))
      );

      console.log("Login Successful!");

      // Update App authentication state
      onLogin();

    } catch (err) {
      console.error(
        "LOGIN ERROR:",
        err.response?.data || err.message
      );

      if (err.response?.status === 401) {
        setError("Invalid username or password.");
      } else if (err.response?.status === 404) {
        setError("Login API not found. Check Django URLs.");
      } else {
        setError(
          err.response?.data?.detail ||
          err.message ||
          "Login failed. Please try again."
        );
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      {/* LEFT GRAPHICS SECTION */}
      <div className="login-visual">

        <div className="visual-content">

          <div className="brand-logo">
            <Users size={25} />
            <span>PeopleCore</span>
          </div>

          <h1>
            Manage Your
            <br />
            PeopleCore <span>Smarter.</span>
          </h1>

          <p>
            A modern HR management platform to manage employees,
            attendance, payroll and workplace operations.
          </p>

          <div className="visual-cards">

            <div className="visual-card">
              <Users size={25} />
              <div>
                <h3>Employees</h3>
                <span>Smart Employee Management</span>
              </div>
            </div>

            <div className="visual-card">
              <CalendarCheck size={25} />
              <div>
                <h3>Attendance</h3>
                <span>Track Daily Attendance</span>
              </div>
            </div>

            <div className="visual-card">
              <ChartNoAxesCombined size={25} />
              <div>
                <h3>Analytics</h3>
                <span>Business Insights & Reports</span>
              </div>
            </div>

          </div>

          <div className="visual-footer">
            <ShieldCheck size={18} />
            Secure & Reliable HR Management
          </div>

        </div>

        <div className="circle circle-one"></div>
        <div className="circle circle-two"></div>

      </div>

      {/* RIGHT LOGIN SECTION */}
      <div className="login-form-section">

        <div className="login-card">

          <div className="mobile-logo">
            <Users size={25} />
            PeopleCore
          </div>

          <div className="login-icon">
            <LockKeyhole size={30} />
          </div>

          <h2>Welcome Back!</h2>

          <p className="login-subtitle">
            Sign in to access your HR management dashboard.
          </p>

          <form onSubmit={handleLogin}>

            <label>Username</label>

            <div className="input-group">
              <UserRound size={19} />

              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                autoComplete="username"
                required
              />
            </div>

            <label>Password</label>

            <div className="input-group">
              <LockKeyhole size={19} />

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
              />
            </div>

            {error && (
              <p className="login-error">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}

              {!loading && <ArrowRight size={20} />}
            </button>

          </form>

          <div className="login-security">
            <ShieldCheck size={16} />
            Your account is protected with secure authentication.
          </div>

          <div className="login-footer">
            PeopleCore HRMS © 2026
          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;
