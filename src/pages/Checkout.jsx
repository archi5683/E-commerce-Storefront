
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Checkout.css";

function Checkout() {
  const { cartItems, cartTotal, removeFromCart } = useCart();

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setCustomer({
      ...customer,
      [name]: value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    cartItems.forEach((item) => {
      removeFromCart(item.id);
    });

    setOrderPlaced(true);
  }

  if (orderPlaced) {
    return (
      <main className="checkout-page container">
        <div className="order-success">
          <div className="success-icon">✓</div>
          <h1>Order Placed Successfully!</h1>
          <p>
            Thank you, {customer.name}! Your order has been
            placed successfully.
          </p>
          <Link to="/" className="checkout-button">
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  if (cartItems.length === 0) {
    return (
      <main className="checkout-page container">
        <h1>Your cart is empty!</h1>
        <Link to="/products">Browse Products</Link>
      </main>
    );
  }

  return (
    <main className="checkout-page container">
      <div className="checkout-heading">
        <p className="section-tagline">ALMOST THERE</p>
        <h1>Checkout</h1>
        <p>Enter your details to complete your order.</p>
      </div>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h2>Delivery Information</h2>

          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={customer.name}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={customer.email}
            onChange={handleChange}
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={customer.phone}
            onChange={handleChange}
            pattern="[0-9]{10}"
            title="Enter a 10-digit phone number"
            required
          />

          <label>Delivery Address</label>
          <textarea
            name="address"
            value={customer.address}
            onChange={handleChange}
            rows="3"
            required
          />

          <label>City</label>
          <input
            type="text"
            name="city"
            value={customer.city}
            onChange={handleChange}
            required
          />

          <label>PIN Code</label>
          <input
            type="text"
            name="pincode"
            value={customer.pincode}
            onChange={handleChange}
            pattern="[0-9]{6}"
            title="Enter a 6-digit PIN code"
            required
          />

          <button type="submit" className="checkout-button">
            Place Order
          </button>
        </form>

        <div className="checkout-summary">
          <h2>Order Summary</h2>

          {cartItems.map((item) => (
            <div className="checkout-item" key={item.id}>
              <span>
                {item.title} × {item.quantity}
              </span>
              <strong>
                ${(item.price * item.quantity).toFixed(2)}
              </strong>
            </div>
          ))}

          <div className="checkout-total">
            <span>Total</span>
            <strong>${cartTotal.toFixed(2)}</strong>
          </div>

          <p className="checkout-note">
            This is a demo checkout. No payment will be collected.
          </p>
        </div>
      </div>
    </main>
  );
}

export default Checkout;
