import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function ViewOrders() {
  const [packages, setPackages] = useState([]);
  const [orders, setOrders] = useState([]);
  const [editingPackageId, setEditingPackageId] = useState(null);
  const [editedServices, setEditedServices] = useState([]);

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      const [pkgRes, orderRes] = await Promise.all([
        axios.get("http://localhost:3001/packages"),
        axios.get("http://localhost:3001/orders"),
      ]);
      setPackages(pkgRes.data);
      setOrders(orderRes.data);
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  // ---------- PACKAGE EDITING ----------
  const handleEditPackage = (pkg) => {
    setEditingPackageId(pkg._id);
    setEditedServices(pkg.services.map((s) => ({ ...s })));
  };

  const handleServiceChange = (index, field, value) => {
    const updated = [...editedServices];
    updated[index][field] = value;
    setEditedServices(updated);
  };

  const handleRemoveService = (index) => {
    const updated = editedServices.filter((_, i) => i !== index);
    setEditedServices(updated);
  };

  const handleSaveChanges = async (pkgId) => {
    try {
      await axios.put(`http://localhost:3001/update-package/${pkgId}`, {
        services: editedServices,
      });
      alert("Package updated successfully!");
      setEditingPackageId(null);
      fetchAll();
    } catch (err) {
      console.error("Error updating package:", err);
    }
  };

  const handleDeletePackage = async (pkgId) => {
    if (window.confirm("Are you sure you want to delete this package?")) {
      try {
        await axios.delete(`http://localhost:3001/delete-package/${pkgId}`);
        alert("Package deleted successfully!");
        fetchAll();
      } catch (err) {
        console.error("Error deleting package:", err);
      }
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center p-3 border-bottom">
        <h3 className="mb-0">
          <Link
            to="/dashboard"
            className="text-dark fw-medium align-self-center text-decoration-none"
          >
            Admin Dashboard
          </Link>
        </h3>
        <div className="d-flex align-items-center gap-2">
          <Link to="/addplan" className="btn rounded-1 text-decoration-none btn-dark">
            Add Plans
          </Link>
          <Link to="/orders" className="btn rounded-1 text-decoration-none btn-warning">
            View Orders
          </Link>
          <button className="btn btn-outline-danger rounded-3 px-4">Logout</button>
        </div>
      </div>

      {/* All Added Packages */}
      <div className="container mt-4">
        <h4>All Added Packages</h4>
        <div className="row">
          {packages.map((pkg) => {
            const isEditing = editingPackageId === pkg._id;
            const totalPrice = (isEditing ? editedServices : pkg.services).reduce(
              (sum, s) => sum + Number(s.price || 0),
              0
            );

            return (
              <div className="col-md-4 mb-4" key={pkg._id}>
                <div className="card shadow-sm border-0">
                  <div className="card-body">
                    <h5 className="fw-bold text-primary">{pkg.packageName}</h5>
                    <p className="mb-1">
                      <strong>Admin:</strong> {pkg.adminName}
                    </p>

                    <ul className="mb-2">
                      {(isEditing ? editedServices : pkg.services).map((s, i) => (
                        <li key={i} className="mb-2">
                          {isEditing ? (
                            <>
                              <input
                                type="text"
                                value={s.name}
                                className="form-control form-control-sm mb-1"
                                onChange={(e) =>
                                  handleServiceChange(i, "name", e.target.value)
                                }
                              />
                              <input
                                type="number"
                                value={s.price}
                                className="form-control form-control-sm mb-1"
                                onChange={(e) =>
                                  handleServiceChange(i, "price", e.target.value)
                                }
                              />
                              <button
                                className="btn btn-sm btn-danger"
                                onClick={() => handleRemoveService(i)}
                              >
                                Remove
                              </button>
                            </>
                          ) : (
                            <>
                              {s.name} — ₹{s.price}
                            </>
                          )}
                        </li>
                      ))}
                    </ul>

                    <p className="fw-semibold text-success mb-3">
                      Total Price: ₹{totalPrice}
                    </p>

                    {isEditing ? (
                      <>
                        <button
                          className="btn btn-sm btn-success me-2"
                          onClick={() => handleSaveChanges(pkg._id)}
                        >
                          Save
                        </button>
                        <button
                          className="btn btn-sm btn-secondary"
                          onClick={() => setEditingPackageId(null)}
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          className="btn btn-sm btn-primary me-2"
                          onClick={() => handleEditPackage(pkg)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDeletePackage(pkg._id)}
                        >
                          Remove
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Orders Table */}
        <div className="mt-5">
          <h4>Customer Orders</h4>
          <table className="table table-bordered table-striped mt-3">
            <thead className="table-dark">
              <tr>
                <th>Order ID</th>
                <th>Customer Name</th>
                <th>Package</th>
                <th>Sales Price (₹)</th>
              </tr>
            </thead>
            <tbody>
              {orders.length > 0 ? (
                orders.map((o) => (
                  <tr key={o._id}>
                    <td>{o.order_id}</td>
                    <td>{o.customerName}</td>
                    <td>{o.packageName}</td>
                    <td>{o.salesPrice}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center">
                    No orders yet.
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

export default ViewOrders;
