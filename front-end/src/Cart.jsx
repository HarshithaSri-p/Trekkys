import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  // Fetch cart items when component loads
  useEffect(() => {
    fetchCartItems();
  }, []);

  const fetchCartItems = async () => {
    try {
      const res = await axios.get("http://localhost:3001/cart");
      setCartItems(res.data);
    } catch (err) {
      console.error("Error fetching cart items:", err);
    }
  };

  // Remove single item from cart
  const handleRemoveItem = async (id) => {
    try {
      await axios.delete(`http://localhost:3001/cart/${id}`);
      alert("🗑️ Item removed from cart");
      fetchCartItems();
    } catch (err) {
      console.error("Error removing item:", err);
    }
  };

  // Empty entire cart
  const handleEmptyCart = async () => {
    try {
      await axios.delete("http://localhost:3001/cart");
      alert("Cart emptied successfully");
      setCartItems([]);
    } catch (err) {
      console.error("Error emptying cart:", err);
    }
  };

  // Confirm order and move to Orders collection
  const handleConfirmOrder = async () => {
    try {
      const res = await axios.post("http://localhost:3001/confirm-order");
      if (res.data.success) {
        alert("Order confirmed successfully!");
        setCartItems([]);
      } else {
        alert(res.data.message);
      }
    } catch (err) {
      console.error("Error confirming order:", err);
    }
  };

  // Calculate overall total
  const totalPrice = cartItems.reduce((sum, item) => sum + item.totalPrice, 0);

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
          <button className="btn btn-outline-danger rounded-3 px-4">
            Logout
          </button>
        </div>
      </div>

      {/* Cart Items Table */}
      <div className="container mt-4">
        <h4>Your Cart</h4>

        {cartItems.length === 0 ? (
          <p className="text-muted mt-3">🛒 Your cart is empty.</p>
        ) : (
          <>
            <table className="table table-striped mt-3">
              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th>Customer</th>
                  <th>Package Name</th>
                  <th>Services (with Price)</th>
                  <th>Total Price (₹)</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item, index) => (
                  <tr key={item._id}>
                    <td>{index + 1}</td>
                    <td>{item.userName}</td>
                    <td>{item.packageName}</td>
                    <td>
                      <ul className="mb-0">
                        {item.services.map((s, i) => (
                          <li key={i}>
                            {s.name} — ₹{s.price}
                          </li>
                        ))}
                      </ul>
                    </td>
                    <td>₹{item.totalPrice}</td>
                    <td>
                      <button
                        onClick={() => handleRemoveItem(item._id)}
                        className="btn btn-sm btn-danger"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="d-flex justify-content-between align-items-center mt-3">
              <h5>Total Amount: ₹{totalPrice}</h5>
              <div>
                <button onClick={handleConfirmOrder} className="btn btn-success me-2">
                  Confirm Order
                </button>
                <button onClick={handleEmptyCart} className="btn btn-outline-danger">
                  Empty Cart
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;
