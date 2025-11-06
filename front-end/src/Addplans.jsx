import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Addplans() {
  const navigate = useNavigate();
  const [packageName, setPackageName] = useState("");
  const [adminName, setAdminName] = useState("");
  const [image, setImage] = useState(null);
  const [services, setServices] = useState([{ name: "", price: "" }]);

  const handleServiceChange = (index, field, value) => {
    const newServices = [...services];
    newServices[index][field] = value;
    setServices(newServices);
  };

  const addServiceField = () => {
    setServices([...services, { name: "", price: "" }]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("packageName", packageName);
    formData.append("adminName", adminName);
    formData.append("image", image);
    formData.append("services", JSON.stringify(services));

    await axios.post("http://localhost:3001/add-package", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    alert("Package added successfully!");
    navigate("/orders");
  };

  return (
    <div>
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
          <Link
            to="/addplan"
            className="btn rounded-1 text-decoration-none btn-dark"
          >
            Add plans
          </Link>
          <Link
            to="/orders"
            className="btn rounded-1 text-decoration-none btn-warning"
          >
            View Orders
          </Link>
          <button className="btn btn-outline-danger rounded-3 px-4">
            Logout
          </button>
        </div>
      </div>

      <div className="container mt-4">
        <h4>Add New Travel Package</h4>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>Package Name</label>
            <input
              type="text"
              className="form-control"
              value={packageName}
              onChange={(e) => setPackageName(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label>Admin Name</label>
            <input
              type="text"
              className="form-control"
              value={adminName}
              onChange={(e) => setAdminName(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label>Upload Image</label>
            <input
              type="file"
              className="form-control"
              onChange={(e) => setImage(e.target.files[0])}
              required
            />
          </div>

          <h5>Services Included</h5>
          {services.map((service, index) => (
            <div key={index} className="d-flex gap-2 mb-2">
              <input
                type="text"
                placeholder="Service name"
                className="form-control"
                value={service.name}
                onChange={(e) =>
                  handleServiceChange(index, "name", e.target.value)
                }
                required
              />
              <input
                type="number"
                placeholder="Price"
                className="form-control"
                value={service.price}
                onChange={(e) =>
                  handleServiceChange(index, "price", e.target.value)
                }
                required
              />
            </div>
          ))}

          <button
            type="button"
            onClick={addServiceField}
            className="btn btn-secondary mb-3"
          >
            + Add Another Service
          </button>

          <br />
          <button type="submit" className="btn btn-success">
            Submit Package
          </button>
        </form>
      </div>
    </div>
  );
}

export default Addplans;
