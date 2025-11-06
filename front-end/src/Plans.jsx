import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Plans() {
  const [plans, setPlans] = useState([]);

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const res = await axios.get("http://localhost:3001/packages");
      setPlans(res.data);
    } catch (err) {
      console.error("Error fetching plans:", err);
    }
  };

  const handleAddToCart = async (pkg) => {
    try {
      // Temporary username (you can replace this with actual logged-in user)
      const userName = "GuestUser";

      const payload = {
        userName,
        packageName: pkg.packageName,
        services: pkg.services,
      };

      await axios.post("http://localhost:3001/add-cart", payload);
      alert("✅ Added to Cart!");
    } catch (err) {
      console.error("Error adding to cart:", err);
      alert("❌ Failed to add to cart. Check backend logs.");
    }
  };

  const handleAddToWishlist = async (pkg) => {
    try {
      const payload = {
        packageName: pkg.packageName,
        adminName: pkg.adminName,
        services: pkg.services,
        image: pkg.image,
      };

      await axios.post("http://localhost:3001/add-wishlist", payload);
      alert("❤️ Added to Wishlist!");
    } catch (err) {
      console.error("Error adding to wishlist:", err);
      alert("❌ Failed to add to wishlist. Check backend logs.");
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center p-3 border-bottom">
        <h3 className="mb-0">
          <Link
            to="/plans"
            className="text-dark fw-medium align-self-center text-decoration-none"
          >
            Trekkys
          </Link>
        </h3>
        <div className="d-flex align-items-center gap-2">
          <Link to="/wishlist" className="btn rounded-1 text-decoration-none btn-dark">
            Wishlist
          </Link>
          <Link to="/cart" className="btn rounded-1 text-decoration-none btn-warning">
            Cart
          </Link>
          <button className="btn btn-outline-danger rounded-3 px-4">Logout</button>
        </div>
      </div>

      {/* Plans List */}
      <div className="container mt-4">
        <h4>Available Packages</h4>
        <div className="row">
          {plans.map((pkg) => (
            <div className="col-md-4 mb-4" key={pkg._id}>
              <div className="card shadow-sm h-100">
                <img
                  src={`http://localhost:3001/uploads/${pkg.image}`}
                  className="card-img-top"
                  alt={pkg.packageName}
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5>{pkg.packageName}</h5>
                  <p>
                    <strong>Admin:</strong> {pkg.adminName}
                  </p>
                  <ul>
                    {pkg.services.map((s, i) => (
                      <li key={i}>
                        {s.name} — ₹{s.price}
                      </li>
                    ))}
                  </ul>

                  <div className="d-flex justify-content-between mt-3">
                    <button
                      onClick={() => handleAddToCart(pkg)}
                      className="btn btn-sm btn-warning"
                    >
                      Add to Cart
                    </button>
                    <button
                      onClick={() => handleAddToWishlist(pkg)}
                      className="btn btn-sm btn-outline-danger"
                    >
                      Add to Wishlist
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Plans;
