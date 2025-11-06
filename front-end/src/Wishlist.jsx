import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    try {
      const res = await axios.get("http://localhost:3001/wishlist");
      setWishlist(res.data);
    } catch (err) {
      console.error("Error fetching wishlist:", err);
    }
  };

  const handleMoveToCart = async (pkg) => {
    try {
      // add to cart first
      await axios.post("http://localhost:3001/add-cart", pkg);
      // remove from wishlist
      await axios.delete(`http://localhost:3001/remove-wishlist/${pkg._id}`);
      alert("Moved to Cart!");
      fetchWishlist();
    } catch (err) {
      console.error("Error moving to cart:", err);
    }
  };

  const handleRemove = async (id) => {
    try {
      await axios.delete(`http://localhost:3001/remove-wishlist/${id}`);
      alert("Removed from Wishlist!");
      fetchWishlist();
    } catch (err) {
      console.error("Error removing wishlist item:", err);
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
          <Link
            to="/wishlist"
            className="btn rounded-1 text-decoration-none btn-dark"
          >
            Wishlist
          </Link>
          <Link
            to="/cart"
            className="btn rounded-1 text-decoration-none btn-warning"
          >
            Cart
          </Link>
          <button className="btn btn-outline-danger rounded-3 px-4">
            Logout
          </button>
        </div>
      </div>

      {/* Wishlist List */}
      <div className="container mt-4">
        <h4>Your Wishlist</h4>
        {wishlist.length === 0 ? (
          <p className="text-muted mt-3">Your wishlist is empty</p>
        ) : (
          <div className="row">
            {wishlist.map((pkg) => (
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
                    <ul>
                      {pkg.services.map((s, i) => (
                        <li key={i}>
                          {s.name} — ₹{s.price}
                        </li>
                      ))}
                    </ul>

                    <div className="d-flex justify-content-between mt-3">
                      <button
                        onClick={() => handleMoveToCart(pkg)}
                        className="btn btn-sm btn-warning"
                      >
                        Move to Cart
                      </button>
                      <button
                        onClick={() => handleRemove(pkg._id)}
                        className="btn btn-sm btn-outline-danger"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Wishlist;
