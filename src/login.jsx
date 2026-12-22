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
  Eye,
  EyeOff,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

function Login({ onLogin }) {
  const [username, setUsername] = useState(
    localStorage.getItem("remembered_username") || ""
  );

  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(
    Boolean(localStorage.getItem("remembered_username"))
  );

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await API.post("token/", {
        username: username.trim(),
        password,
      });

      if (!response.data.access || !response.data.refresh) {
        throw new Error("JWT tokens were not received.");
      }

      localStorage.setItem("access_token", response.data.access);
      localStorage.setItem("refresh_token", response.data.refresh);

      if (rememberMe) {
        localStorage.setItem("remembered_username", username.trim());
      } else {
        localStorage.removeItem("remembered_username");
      }

      onLogin();

    } catch (err) {
      console.error("LOGIN ERROR:", err.response?.data || err.message);

      if (err.response?.status === 401) {
        setError("Invalid username or password. Please try again.");
      } else if (err.response?.status === 404) {
        setError("Login API not found. Please check Django URLs.");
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

  const handleForgotPassword = () => {
    alert(
      "Please contact your HR administrator to reset your password."
    );
  };

  return (
    <div className="login-page">

      {/* LEFT BRANDING SECTION */}

      <section className="login-visual">

        <div className="visual-decoration decoration-one"></div>
        <div className="visual-decoration decoration-two"></div>
        <div className="visual-decoration decoration-three"></div>

        <div className="visual-content">

          <div className="brand-logo">
            <div className="brand-icon">
              <Users size={27} />
            </div>
           <h3 style={{ fontSize: "1.5rem", fontWeight: "bold" ,color: "#fff"}}>
            <span style={{ color: "#fff" }}>HR MANAGEMENT SYSTEM</span>
          </h3>
          </div>

          <div className="visual-badge">
            <Sparkles size={16} />
            Smart HR Management Platform
          </div>

          {/* <h1>
            Manage Your
            <br />
            Workforce
            <br />
            <span>Smarter.</span>
          </h1> */}

          <p className="visual-description">
            Simplify your HR operations with one powerful platform.
            Manage employees, attendance, payroll and workplace
            activities efficiently.
          </p>

          <div className="visual-cards">

            <div className="visual-card">
              <div className="visual-card-icon">
                <Users size={23} />
              </div>
              <div>
                <h3>Employee Management</h3>
                <span>Manage employee information easily</span>
              </div>
            </div>

            <div className="visual-card">
              <div className="visual-card-icon">
                <CalendarCheck size={23} />
              </div>
              <div>
                <h3>Attendance Tracking</h3>
                <span>Monitor daily employee attendance</span>
              </div>
            </div>

            <div className="visual-card">
              <div className="visual-card-icon">
                <ChartNoAxesCombined size={23} />
              </div>
              <div>
                <h3>Reports & Analytics</h3>
                <span>Get valuable business insights</span>
              </div>
            </div>

          </div>

          <div className="visual-footer">
            <ShieldCheck size={19} />
            Secure, Reliable & Efficient HR Management
          </div>

        </div>

      </section>

      {/* RIGHT LOGIN SECTION */}

      <section className="login-form-section">

        <div className="login-card">

          <div className="mobile-logo">
            <div className="brand-icon">
              <Users size={24} />
            </div>
            PeopleCore
          </div>

          <div className="login-icon">
            <LockKeyhole size={29} />
          </div>

          <div className="login-heading">
            <span className="welcome-label">WELCOME BACK</span>

            <h2>Sign In</h2>

            <p className="login-subtitle">
              Enter your credentials to access your HR dashboard.
            </p>
          </div>

          <form onSubmit={handleLogin}>

            {/* USERNAME */}

            <label htmlFor="username">Username</label>

            <div className="input-group">
              <UserRound size={20} />

              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                autoComplete="username"
                required
              />
            </div>

            {/* PASSWORD */}

            <label htmlFor="password">Password</label>

            <div className="input-group">
              <LockKeyhole size={20} />

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                title={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </button>

            </div>

            {/* REMEMBER ME AND FORGOT PASSWORD */}

            <div className="login-options">

              <label className="remember-option">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                className="forgot-password"
                onClick={handleForgotPassword}
              >
                Forgot Password?
              </button>

            </div>

            {/* ERROR MESSAGE */}

            {error && (
              <div className="login-error" role="alert">
                {error}
              </div>
            )}

            {/* LOGIN BUTTON */}

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="login-spinner"></span>
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight size={20} />
                </>
              )}
            </button>

          </form>

          {/* SECURITY INFORMATION */}

          <div className="login-security">
            <ShieldCheck size={18} />

            <span>
              Your account is protected with secure authentication.
            </span>
          </div>

          <div className="login-trust">
            <CheckCircle2 size={15} />
            Secure access to your workplace
          </div>

          <div className="login-footer">
            <p>PeopleCore HRMS © 2026</p>
            <span>Human Resource Management System</span>
          </div>

        </div>

      </section>

    </div>
  );
}

export default Login;