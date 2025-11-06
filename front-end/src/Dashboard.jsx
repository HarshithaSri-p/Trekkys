import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function Dashboard() {
  const [packages, setPackages] = useState([]);
  const [totalOrders, setTotalOrders] = useState(0);
  const [totalSales, setTotalSales] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:3001/packages");
        const pkgData = res.data;

        const totalOrdersCount = pkgData.length;
        const totalSalesAmount = pkgData.reduce((sum, pkg) => {
          const pkgTotal = pkg.services.reduce(
            (sub, s) => sub + Number(s.price || 0),
            0
          );
          return sum + pkgTotal;
        }, 0);

        setPackages(pkgData);
        setTotalOrders(totalOrdersCount);
        setTotalSales(totalSalesAmount);
      } catch (err) {
        console.error("Error fetching package data:", err);
      }
    };

    fetchData();
  }, []);

  // Prepare chart data based on total price of each package
  const chartData = packages.map((pkg) => ({
    name: pkg.packageName,
    value: pkg.services.reduce((sum, s) => sum + Number(s.price || 0), 0),
  }));

  const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042", "#00C49F"];

  return (
    <div>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center p-3 border-bottom">
        <h3 className="mb-0">
          <Link
            to="/dashboard"
            className="text-dark fw-medium align-self-center text-decoration-none"
          >
            Dashboard
          </Link>
        </h3>
        <div className="d-flex align-items-center gap-2">
          <Link to="/addplan" className="btn rounded-1 text-decoration-none btn-dark">
            Add plans
          </Link>
          <Link to="/orders" className="btn rounded-1 text-decoration-none btn-warning">
            View orders
          </Link>
          <button className="btn btn-outline-danger rounded-3 px-4">Logout</button>
        </div>
      </div>

      {/* KPI and Chart Section */}
      <div className="container mt-4">
        <div className="row g-4 align-items-center">
          {/* KPI Column */}
          <div className="col-md-6">
            <div className="d-flex flex-column gap-3">
              <div
                className="bg-dark text-white rounded-3 p-4 flex-fill text-center shadow"
                style={{ minHeight: "100px" }}
              >
                <h5>Total Packages</h5>
                <h3>{totalOrders}</h3>
              </div>
              <div
                className="bg-warning text-dark rounded-3 p-4 flex-fill text-center shadow"
                style={{ minHeight: "100px" }}
              >
                <h5>Total Sales (₹)</h5>
                <h3>₹{totalSales}</h3>
              </div>
            </div>
          </div>

          {/* Donut Chart Column */}
          <div className="col-md-6">
            <div className="card p-3 shadow-sm">
              <h6 className="text-center">Package Contribution (%)</h6>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, percent }) =>
                      `${name} ${(percent * 100).toFixed(0)}%`
                    }
                  >
                    {chartData.map((_, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Package Details Table */}
        <div className="mt-5">
          <h5>Package Details</h5>
          <table className="table table-striped table-hover mt-3 shadow-sm">
            <thead className="table-dark">
              <tr>
                <th>Package Name</th>
                <th>Package Content (with Price)</th>
                <th>Total Price (₹)</th>
              </tr>
            </thead>
            <tbody>
              {packages.length > 0 ? (
                packages.map((pkg) => {
                  const totalPrice = pkg.services.reduce(
                    (sum, s) => sum + Number(s.price || 0),
                    0
                  );
                  return (
                    <tr key={pkg._id}>
                      <td>{pkg.packageName}</td>
                      <td>
                        <ul className="mb-0">
                          {pkg.services.map((s, i) => (
                            <li key={i}>
                              {s.name} — ₹{s.price}
                            </li>
                          ))}
                        </ul>
                      </td>
                      <td>₹{totalPrice}</td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="3" className="text-center text-muted">
                    No packages added yet.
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

export default Dashboard;
