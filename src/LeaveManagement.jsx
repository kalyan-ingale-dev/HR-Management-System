import { useEffect, useState } from "react";
import API from "./services/api";
import {
  CalendarDays,
  PlusCircle,
  CheckCircle,
  XCircle
} from "lucide-react";

import "./LeaveManagement.css";

function LeaveManagement() {
  const [employees, setEmployees] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    employee: "",
    leave_type: "CASUAL",
    start_date: "",
    end_date: "",
    reason: ""
  });

  // Fetch Employees
  const fetchEmployees = async () => {
    try {
      const response = await API.get("employees/");
      setEmployees(response.data.results || response.data);
    } catch (error) {
      console.error("Employee fetch error:", error);
    }
  };

  // Fetch Leave Requests
  const fetchLeaves = async () => {
    try {
      const response = await API.get("leaves/");
      setLeaves(response.data.results || response.data);
    } catch (error) {
      console.error("Leave fetch error:", error);
    }
  };

  useEffect(() => {
    fetchEmployees();
    fetchLeaves();
  }, []);

  // Handle Input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Apply Leave
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.employee) {
      setMessage("Please select an employee.");
      return;
    }

    if (formData.end_date < formData.start_date) {
      setMessage("End date cannot be before start date.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      await API.post("leaves/", formData);

      setMessage("Leave request submitted successfully!");

      setFormData({
        employee: "",
        leave_type: "CASUAL",
        start_date: "",
        end_date: "",
        reason: ""
      });

      fetchLeaves();

    } catch (error) {
      setMessage(
        error.response?.data?.detail ||
        "Unable to submit leave request."
      );
    } finally {
      setLoading(false);
    }
  };

  // Approve / Reject Leave
  const updateLeaveStatus = async (id, newStatus) => {
    try {
      await API.patch(`leaves/${id}/`, {
        status: newStatus
      });

      setMessage(`Leave ${newStatus.toLowerCase()} successfully!`);

      fetchLeaves();

    } catch (error) {
      setMessage("Unable to update leave status.");
    }
  };

  const pendingCount = leaves.filter(
    (leave) => leave.status === "PENDING"
  ).length;

  const approvedCount = leaves.filter(
    (leave) => leave.status === "APPROVED"
  ).length;

  const rejectedCount = leaves.filter(
    (leave) => leave.status === "REJECTED"
  ).length;

  return (
    <div className="leave-page">

      <div className="leave-header">
        <div>
          <h1>Leave Management</h1>
          <p>Manage employee leave requests.</p>
        </div>
      </div>

      {/* Statistics */}
      <div className="leave-stats">

        <div className="leave-stat-card">
          <CalendarDays />
          <h3>Total Requests</h3>
          <h2>{leaves.length}</h2>
        </div>

        <div className="leave-stat-card">
          <CalendarDays />
          <h3>Pending</h3>
          <h2>{pendingCount}</h2>
        </div>

        <div className="leave-stat-card">
          <CheckCircle />
          <h3>Approved</h3>
          <h2>{approvedCount}</h2>
        </div>

        <div className="leave-stat-card">
          <XCircle />
          <h3>Rejected</h3>
          <h2>{rejectedCount}</h2>
        </div>

      </div>

      {/* Apply Leave Form */}
      <div className="leave-form-section">

        <h2>
          <PlusCircle size={22} />
          Apply Leave
        </h2>

        <form onSubmit={handleSubmit}>

          <div className="leave-form-grid">

            <div className="leave-input">
              <label>Employee</label>

              <select
                name="employee"
                value={formData.employee}
                onChange={handleChange}
                required
              >
                <option value="">Select Employee</option>

                {employees.map((employee) => (
                  <option key={employee.id} value={employee.id}>
                    {employee.first_name} {employee.last_name}
                  </option>
                ))}
              </select>
            </div>

            <div className="leave-input">
              <label>Leave Type</label>

              <select
                name="leave_type"
                value={formData.leave_type}
                onChange={handleChange}
              >
                <option value="CASUAL">Casual Leave</option>
                <option value="SICK">Sick Leave</option>
                <option value="PAID">Paid Leave</option>
              </select>
            </div>

            <div className="leave-input">
              <label>Start Date</label>

              <input
                type="date"
                name="start_date"
                value={formData.start_date}
                onChange={handleChange}
                required
              />
            </div>

            <div className="leave-input">
              <label>End Date</label>

              <input
                type="date"
                name="end_date"
                value={formData.end_date}
                onChange={handleChange}
                min={formData.start_date || undefined}
                required
              />
            </div>

            <div className="leave-input full-width">
              <label>Reason</label>

              <textarea
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                placeholder="Enter leave reason..."
                required
              />
            </div>

          </div>

          <button
            type="submit"
            className="apply-leave-btn"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit Leave Request"}
          </button>

          {message && (
            <p className="leave-message">{message}</p>
          )}

        </form>

      </div>

      {/* Leave History */}
      <div className="leave-table-section">

        <h2>Leave Requests</h2>

        <div className="leave-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Employee ID</th>
                <th>Leave Type</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {leaves.map((leave) => (
                <tr key={leave.id}>

                  <td>{leave.employee}</td>
                  <td>{leave.leave_type}</td>
                  <td>{leave.start_date}</td>
                  <td>{leave.end_date}</td>
                  <td>{leave.reason}</td>

                  <td>
                    <span className={`leave-status ${leave.status?.toLowerCase()}`}>
                      {leave.status}
                    </span>
                  </td>

                  <td>
                    {leave.status === "PENDING" && (
                      <div className="leave-actions">

                        <button
                          className="approve-btn"
                          onClick={() =>
                            updateLeaveStatus(leave.id, "APPROVED")
                          }
                        >
                          Approve
                        </button>

                        <button
                          className="reject-btn"
                          onClick={() =>
                            updateLeaveStatus(leave.id, "REJECTED")
                          }
                        >
                          Reject
                        </button>

                      </div>
                    )}

                  </td>

                </tr>
              ))}

              {leaves.length === 0 && (
                <tr>
                  <td colSpan="7">No leave requests found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
}

export default LeaveManagement;