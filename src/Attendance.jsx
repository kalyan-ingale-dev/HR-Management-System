import { useEffect, useState } from "react";
import API from "./services/api";
import {
  Clock,
  LogIn,
  LogOut,
  CalendarDays,
  Users
} from "lucide-react";

import "./Attendance.css";

function Attendance() {
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState([]);

  const [employeeId, setEmployeeId] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Fetch Employees
  const fetchEmployees = async () => {
    try {
      const response = await API.get("employees/");

      const data = response.data.results || response.data;

      setEmployees(data);
    } catch (error) {
      console.error("Employee fetch error:", error);
    }
  };

  // Fetch Attendance
  const fetchAttendance = async () => {
    try {
      const response = await API.get("attendance/");
      setAttendance(response.data.results || response.data);
    } catch (error) {
      console.error("Attendance fetch error:", error);
    }
  };

  useEffect(() => {
    fetchEmployees();
    fetchAttendance();
  }, []);

  // Check In
  const handleCheckIn = async () => {
    if (!employeeId) {
      setMessage("Please select an employee.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      await API.post("attendance/check_in/", {
        employee: employeeId
      });

      setMessage("Check In Successful!");

      fetchAttendance();

    } catch (error) {
      setMessage(
        error.response?.data?.error || "Check In Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  // Check Out
  const handleCheckOut = async () => {
    if (!employeeId) {
      setMessage("Please select an employee.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      await API.post("attendance/check_out/", {
        employee: employeeId
      });

      setMessage("Check Out Successful!");

      fetchAttendance();

    } catch (error) {
      setMessage(
        error.response?.data?.error || "Check Out Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  const presentCount = attendance.filter(
    (item) => item.status === "PRESENT"
  ).length;

  return (
    <div className="attendance-page">

      <div className="attendance-header">
        <div>
          <h1>Attendance Management</h1>
          <p>Manage employee attendance and working hours.</p>
        </div>
      </div>

      {/* Attendance Cards */}
      <div className="attendance-actions">

        <div className="attendance-card">
          <Clock size={35} />

          <h3>Daily Attendance</h3>
          <p>Select employee to record attendance.</p>

          <select
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)}
          >
            <option value="">Select Employee</option>

            {employees.map((employee) => (
              <option key={employee.id} value={employee.id}>
                {employee.first_name} {employee.last_name}
              </option>
            ))}
          </select>

          <button
            className="checkin-btn"
            onClick={handleCheckIn}
            disabled={loading}
          >
            <LogIn size={18} />
            Check In
          </button>

          <button
            className="checkout-btn"
            onClick={handleCheckOut}
            disabled={loading}
          >
            <LogOut size={18} />
            Check Out
          </button>

          {message && (
            <p className="attendance-message">{message}</p>
          )}
        </div>

        <div className="attendance-card">
          <CalendarDays size={35} />

          <h3>Total Attendance</h3>
          <h2>{attendance.length}</h2>

          <p>Total attendance records</p>
        </div>

        <div className="attendance-card">
          <Users size={35} />

          <h3>Present Records</h3>
          <h2>{presentCount}</h2>

          <p>Present attendance entries</p>
        </div>

      </div>

      {/* Attendance History */}
      <div className="attendance-table-section">

        <h2>Attendance History</h2>

        <table>
          <thead>
            <tr>
              <th>Employee</th>
              <th>Date</th>
              <th>Check In</th>
              <th>Check Out</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {attendance.map((item) => (
              <tr key={item.id}>
                <td>{item.employee_name}</td>
                <td>{item.date}</td>
                <td>{item.check_in || "--"}</td>
                <td>{item.check_out || "--"}</td>
                <td>{item.status}</td>
              </tr>
            ))}

            {attendance.length === 0 && (
              <tr>
                <td colSpan="5">
                  No attendance records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>

      </div>

    </div>
  );
}

export default Attendance;