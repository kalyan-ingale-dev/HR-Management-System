import { useState, useEffect } from "react";
import Login from "./login";
import API from "./services/api";
import Attendance from "./Attendance";
import LeaveManagement from "./LeaveManagement";
import Payroll from "./Payroll";
import Settings from "./Settings";

import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  ClipboardList,
  Building2,
  Wallet,
  Settings as SettingsIcon,
  LogOut,
  Search,
  Bell,
  Plus,
  Pencil,
  Trash2,
} from "lucide-react";

import "./App.css";

// EMPLOYEE MANAGEMENT COMPONENT
function EmployeeManagement({
  employees,
  filteredEmployees,
  search,
  setSearch,
  showForm,
  setShowForm,
  formData,
  setFormData,
  initialForm,
  editingId,
  setEditingId,
  handleChange,
  handleSubmit,
  handleEdit,
  handleDelete,
}) {
  return (
    <section className="employee-section">

      <div className="employee-header">

        <div>
          <h2>Employee Management</h2>
          <p>Manage your organization employees</p>
        </div>

        <button
          className="btn-primary"
          onClick={() => {
            setFormData(initialForm);
            setEditingId(null);
            setShowForm(!showForm);
          }}
        >
          <Plus size={17} />
          Add Employee
        </button>

      </div>

      {/* EMPLOYEE FORM */}
      {showForm && (

        <form className="employee-form" onSubmit={handleSubmit}>

          <input
            name="employee_id"
            placeholder="Employee ID"
            value={formData.employee_id}
            onChange={handleChange}
            required
          />

          <input
            name="first_name"
            placeholder="First Name"
            value={formData.first_name}
            onChange={handleChange}
            required
          />

          <input
            name="last_name"
            placeholder="Last Name"
            value={formData.last_name}
            onChange={handleChange}
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <select
            name="department"
            value={formData.department}
            onChange={handleChange}
            required
          >
            <option value="">Select Department</option>
            <option value="IT">IT</option>
            <option value="HR">HR</option>
            <option value="FINANCE">Finance</option>
            <option value="MARKETING">Marketing</option>
            <option value="SALES">Sales</option>
          </select>

          <input
            name="designation"
            placeholder="Designation"
            value={formData.designation}
            onChange={handleChange}
            required
          />

          <input
            name="salary"
            type="number"
            placeholder="Salary"
            value={formData.salary}
            onChange={handleChange}
            required
          />

          <input
            name="joining_date"
            type="date"
            value={formData.joining_date}
            onChange={handleChange}
            required
          />

          <button className="btn-primary" type="submit">
            {editingId ? "Update Employee" : "Save Employee"}
          </button>

          <button
            type="button"
            className="btn-danger"
            onClick={() => {
              setShowForm(false);
              setEditingId(null);
              setFormData(initialForm);
            }}
          >
            Cancel
          </button>

        </form>

      )}

      {/* SEARCH */}
      <div className="search-box">

        <Search size={18} />

        <input
          type="text"
          placeholder="Search employees..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      {/* EMPLOYEE TABLE */}
      <div className="table-container">

        <table>

          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Employee Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Designation</th>
              <th>Salary</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {filteredEmployees.map((employee) => (

              <tr key={employee.id}>

                <td>{employee.employee_id}</td>

                <td>
                  {employee.first_name} {employee.last_name}
                </td>

                <td>{employee.email}</td>

                <td>{employee.department}</td>

                <td>{employee.designation}</td>

                <td>
                  ₹{Number(employee.salary).toLocaleString("en-IN")}
                </td>

                <td>

                  <button
                    className="btn-edit"
                    onClick={() => handleEdit(employee)}
                  >
                    <Pencil size={15} />
                  </button>

                  <button
                    className="btn-danger"
                    onClick={() => handleDelete(employee.id)}
                  >
                    <Trash2 size={15} />
                  </button>

                </td>

              </tr>

            ))}

            {filteredEmployees.length === 0 && (
              <tr>
                <td colSpan="7">No employees found.</td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </section>
  );
}


// MAIN APP
function App() {

  // AUTHENTICATION
  const [isAuthenticated, setIsAuthenticated] = useState(
    Boolean(localStorage.getItem("access_token"))
  );

  // NAVIGATION
  const [activePage, setActivePage] = useState("Dashboard");

  // EMPLOYEE STATES
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const initialForm = {
    employee_id: "",
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    salary: "",
    joining_date: "",
  };

  const [formData, setFormData] = useState(initialForm);


  // FETCH EMPLOYEES
  const fetchEmployees = async () => {
    try {
      const response = await API.get("employees/");

      // Support both normal list responses and DRF paginated responses.
      const employeeList = Array.isArray(response.data)
        ? response.data
        : Array.isArray(response.data?.results)
          ? response.data.results
          : [];

      setEmployees(employeeList);

    } catch (error) {
      console.error(
        "Employee Fetch Error:",
        error.response?.data || error
      );
    }
  };


  useEffect(() => {
    if (isAuthenticated) {
      fetchEmployees();
    }
  }, [isAuthenticated]);


  // INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  // ADD / UPDATE EMPLOYEE
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prepare values in the expected JSON-friendly format.
    const employeePayload = {
      ...formData,
      employee_id: formData.employee_id.trim(),
      first_name: formData.first_name.trim(),
      last_name: formData.last_name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      department: formData.department,
      designation: formData.designation.trim(),
      salary: Number(formData.salary),
      joining_date: formData.joining_date,
    };

    if (!Number.isFinite(employeePayload.salary) || employeePayload.salary < 0) {
      alert("Please enter a valid salary.");
      return;
    }

    try {
      if (editingId) {
        await API.put(`employees/${editingId}/`, employeePayload);
        alert("Employee updated successfully!");
      } else {
        await API.post("employees/", employeePayload);
        alert("Employee added successfully!");
      }

      setFormData({ ...initialForm });
      setEditingId(null);
      setShowForm(false);
      await fetchEmployees();
    } catch (error) {
      console.error("EMPLOYEE SAVE ERROR:", error);

      const data = error.response?.data;
      let details = "";

      if (data && typeof data === "object") {
        details = Object.entries(data)
          .map(([field, messages]) => {
            const message = Array.isArray(messages)
              ? messages.join(", ")
              : typeof messages === "object"
                ? JSON.stringify(messages)
                : String(messages);
            return `${field}: ${message}`;
          })
          .join("\n");
      } else if (typeof data === "string") {
        details = data;
      } else if (error.request) {
        details = "The backend did not respond. Check that Django is running at http://127.0.0.1:8000.";
      } else {
        details = error.message || "Unknown error.";
      }

      alert(`Unable to save employee.\n\n${details || "Check the browser console for details."}`);
    }
  };


  // EDIT EMPLOYEE
  const handleEdit = (employee) => {

    setFormData({
      employee_id: employee.employee_id,
      first_name: employee.first_name,
      last_name: employee.last_name,
      email: employee.email,
      phone: employee.phone,
      department: employee.department,
      designation: employee.designation,
      salary: employee.salary,
      joining_date: employee.joining_date,
    });

    setEditingId(employee.id);
    setShowForm(true);

    setActivePage("Employees");
  };


  // DELETE EMPLOYEE
  const handleDelete = async (id) => {

    if (
      window.confirm(
        "Are you sure you want to delete this employee?"
      )
    ) {

      try {

        await API.delete(`employees/${id}/`);

        fetchEmployees();

      } catch (error) {

        console.error("Delete Error:", error);

        alert("Unable to delete employee.");

      }

    }
  };


  // LOGOUT
  const handleLogout = () => {

    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");

    setIsAuthenticated(false);

    setActivePage("Dashboard");
  };


  // LOGIN PAGE
  if (!isAuthenticated) {

    return (
      <Login
        onLogin={() => setIsAuthenticated(true)}
      />
    );

  }


  // SEARCH EMPLOYEES
  const safeEmployees = Array.isArray(employees) ? employees : [];

  const filteredEmployees = safeEmployees.filter((employee) =>
    `${employee.first_name || ""} ${employee.last_name || ""} ${employee.employee_id || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );


  // REUSABLE EMPLOYEE SECTION
  const employeeSection = (
    <EmployeeManagement
      employees={employees}
      filteredEmployees={filteredEmployees}
      search={search}
      setSearch={setSearch}
      showForm={showForm}
      setShowForm={setShowForm}
      formData={formData}
      setFormData={setFormData}
      initialForm={initialForm}
      editingId={editingId}
      setEditingId={setEditingId}
      handleChange={handleChange}
      handleSubmit={handleSubmit}
      handleEdit={handleEdit}
      handleDelete={handleDelete}
    />
  );


  // PAGE TITLE
  const pageTitles = {
    Dashboard: "Dashboard Overview",
    Employees: "Employee Management",
    Attendance: "Attendance Management",
    "Leave Management": "Leave Management",
    Departments: "Department Management",
    Payroll: "Payroll Management",
    Settings: "Settings",
  };


  return (

    <div className="dashboard-container">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="sidebar-logo">
          PeopleCore
        </div>


        {/* SIDEBAR MENU */}
        <div className="sidebar-menu">

          <a
            className={activePage === "Dashboard" ? "active" : ""}
            onClick={() => setActivePage("Dashboard")}
          >
            <LayoutDashboard size={19} />
            Dashboard
          </a>


          <a
            className={activePage === "Employees" ? "active" : ""}
            onClick={() => setActivePage("Employees")}
          >
            <Users size={19} />
            Employees
          </a>


          <a
            className={activePage === "Attendance" ? "active" : ""}
            onClick={() => setActivePage("Attendance")}
          >
            <CalendarCheck size={19} />
            Attendance
          </a>


          <a
            className={
              activePage === "Leave Management" ? "active" : ""
            }
            onClick={() => setActivePage("Leave Management")}
          >
            <ClipboardList size={19} />
            Leave Management
          </a>


          <a
            className={activePage === "Departments" ? "active" : ""}
            onClick={() => setActivePage("Departments")}
          >
            <Building2 size={19} />
            Departments
          </a>


          <a
            className={activePage === "Payroll" ? "active" : ""}
            onClick={() => setActivePage("Payroll")}
          >
            <Wallet size={19} />
            Payroll
          </a>


          <a
            className={activePage === "Settings" ? "active" : ""}
            onClick={() => setActivePage("Settings")}
          >
            <SettingsIcon size={19} />
            Settings
          </a>

        </div>


        {/* LOGOUT */}
        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          <LogOut size={18} />
          Logout
        </button>

      </aside>


      {/* MAIN CONTENT */}
      <main className="main-content">


        {/* TOPBAR */}
        <header className="topbar">

          <div>

            <h1>
              {pageTitles[activePage]}
            </h1>

            <p>
              Welcome to PeopleCore HRMS
            </p>

          </div>


          <div className="topbar-right">

            <Bell size={21} />

            <div className="user-profile">

              <div className="user-avatar">
                K
              </div>

              <div>
                <strong>Admin</strong>
                <p>Administrator</p>
              </div>

            </div>

          </div>

        </header>


        {/* DASHBOARD PAGE */}
        {activePage === "Dashboard" && (

          <>

            {/* STATISTICS */}
            <section className="stats-grid">

              <div className="stat-card">

                <p>Total Employees</p>

                <h2>
                  {safeEmployees.length}
                </h2>

                <span>
                  Registered Employees
                </span>

              </div>


              <div className="stat-card">

                <p>Active Employees</p>

                <h2>
                  {safeEmployees.filter((e) => e.is_active).length}
                </h2>

                <span>
                  Currently Active
                </span>

              </div>


              <div className="stat-card">

                <p>Departments</p>

                <h2>
                  {new Set(
                    safeEmployees.map((e) => e.department)
                  ).size}
                </h2>

                <span>
                  Available Departments
                </span>

              </div>


              <div className="stat-card">

                <p>Total Payroll</p>

                <h2>
                  ₹
                  {safeEmployees.reduce(
                    (total, e) =>
                      total + Number(e.salary || 0),
                    0
                  ).toLocaleString("en-IN")}
                </h2>

                <span>
                  Monthly Salary Total
                </span>

              </div>

            </section>


            {/* ORIGINAL EMPLOYEE MANAGEMENT */}
            {employeeSection}

          </>

        )}


        {/* EMPLOYEES PAGE */}
        {activePage === "Employees" && (

          <>
            {employeeSection}
          </>

        )}


        {/* ATTENDANCE PAGE */}
        {activePage === "Attendance" && <Attendance />}


        {/* LEAVE MANAGEMENT PAGE */}
        {activePage === "Leave Management" && <LeaveManagement />}


        {/* DEPARTMENTS PAGE */}
        {activePage === "Departments" && (

          <section className="employee-section">

            <div className="employee-header">
              <div>
                <h2>Department Management</h2>
                <p>Employees by department</p>
              </div>
            </div>


            <div className="stats-grid">

              {[
                "IT",
                "HR",
                "FINANCE",
                "MARKETING",
                "SALES",
              ].map((department) => (

                <div className="stat-card" key={department}>

                  <p>{department}</p>

                  <h2>
                    {
                      safeEmployees.filter(
                        (e) => e.department === department
                      ).length
                    }
                  </h2>

                  <span>Employees</span>

                </div>

              ))}

            </div>

          </section>

        )}


        {/* PAYROLL PAGE */}
        {activePage === "Payroll" && <Payroll employees={safeEmployees} />}


        {/* SETTINGS PAGE */}
        {activePage === "Settings" && <Settings />}

      </main>

    </div>

  );

}

export default App;