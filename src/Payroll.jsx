import { useState } from "react";
import {
  Wallet,
  Users,
  IndianRupee,
  CheckCircle,
  Clock
} from "lucide-react";

import "./Payroll.css";

function Payroll({ employees = [] }) {
  const [deductions, setDeductions] = useState({});
  const [paidEmployees, setPaidEmployees] = useState([]);

  const getSalary = (employee) => {
    return Number(employee.salary || 0);
  };

  const getDeduction = (employee) => {
    return Number(deductions[employee.id] || 0);
  };

  const getNetSalary = (employee) => {
    return Math.max(0, getSalary(employee) - getDeduction(employee));
  };

  const totalSalary = employees.reduce(
    (total, employee) => total + getSalary(employee),
    0
  );

  const totalDeduction = employees.reduce(
    (total, employee) => total + getDeduction(employee),
    0
  );

  const totalNetSalary = totalSalary - totalDeduction;

  const paidCount = paidEmployees.length;

  const handleDeduction = (id, value) => {
    setDeductions({
      ...deductions,
      [id]: Math.max(0, Number(value))
    });
  };

  const togglePayment = (id) => {
    setPaidEmployees((previous) =>
      previous.includes(id)
        ? previous.filter((employeeId) => employeeId !== id)
        : [...previous, id]
    );
  };

  return (
    <div className="payroll-page">

      <div className="payroll-header">
        <div>
          <h1>Payroll Management</h1>
          <p>Manage employee salaries and payment status.</p>
        </div>

        <div className="payroll-month">
          <label>Payroll Month</label>
          <input type="month" defaultValue={new Date().toISOString().slice(0, 7)} />
        </div>
      </div>

      <div className="payroll-stats">

        <div className="payroll-card">
          <div className="payroll-icon">
            <Users />
          </div>
          <p>Total Employees</p>
          <h2>{employees.length}</h2>
        </div>

        <div className="payroll-card">
          <div className="payroll-icon">
            <Wallet />
          </div>
          <p>Gross Salary</p>
          <h2>₹{totalSalary.toLocaleString("en-IN")}</h2>
        </div>

        <div className="payroll-card">
          <div className="payroll-icon">
            <IndianRupee />
          </div>
          <p>Total Deductions</p>
          <h2>₹{totalDeduction.toLocaleString("en-IN")}</h2>
        </div>

        <div className="payroll-card">
          <div className="payroll-icon">
            <CheckCircle />
          </div>
          <p>Net Payroll</p>
          <h2>₹{totalNetSalary.toLocaleString("en-IN")}</h2>
        </div>

      </div>

      <div className="payroll-table-section">

        <div className="payroll-table-header">
          <div>
            <h2>Employee Salary Details</h2>
            <p>View and manage monthly salary payments.</p>
          </div>

          <span className="payment-summary">
            {paidCount} / {employees.length} Paid
          </span>
        </div>

        <div className="payroll-table-wrapper">

          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Department</th>
                <th>Basic Salary</th>
                <th>Deduction (₹)</th>
                <th>Net Salary</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {employees.map((employee) => {
                const isPaid = paidEmployees.includes(employee.id);

                return (
                  <tr key={employee.id}>

                    <td>
                      <strong>
                        {employee.first_name} {employee.last_name}
                      </strong>
                      <small>{employee.employee_id}</small>
                    </td>

                    <td>{employee.department || "N/A"}</td>

                    <td>
                      ₹{getSalary(employee).toLocaleString("en-IN")}
                    </td>

                    <td>
                      <input
                        className="deduction-input"
                        type="number"
                        min="0"
                        max={getSalary(employee)}
                        value={deductions[employee.id] ?? ""}
                        placeholder="0"
                        onChange={(e) =>
                          handleDeduction(employee.id, e.target.value)
                        }
                      />
                    </td>

                    <td>
                      <strong>
                        ₹{getNetSalary(employee).toLocaleString("en-IN")}
                      </strong>
                    </td>

                    <td>
                      <span className={isPaid ? "paid-status" : "pending-status"}>
                        {isPaid ? (
                          <><CheckCircle size={14} /> Paid</>
                        ) : (
                          <><Clock size={14} /> Pending</>
                        )}
                      </span>
                    </td>

                    <td>
                      <button
                        className={isPaid ? "unpaid-btn" : "pay-btn"}
                        onClick={() => togglePayment(employee.id)}
                      >
                        {isPaid ? "Mark Pending" : "Mark Paid"}
                      </button>
                    </td>

                  </tr>
                );
              })}

              {employees.length === 0 && (
                <tr>
                  <td colSpan="7" className="empty-payroll">
                    No employees found. Please add employees first.
                  </td>
                </tr>
              )}

            </tbody>
          </table>

        </div>
      </div>

    </div>
  );
}

export default Payroll;