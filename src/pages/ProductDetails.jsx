
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  const { addToCart } = useCart();

  useEffect(() => {
    setLoading(true);
    setError("");

    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Product not found");
        }
        return response.json();
      })
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Unable to load product details. Please try again.");
        setLoading(false);
      });
  }, [id]);

  function handleAddToCart() {
    addToCart(product);
    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 1500);
  }

  if (loading) {
    return (
      <div className="products-message">
        Loading product details...
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="products-message">
        {error || "Product not found."}
        <br />
        <Link to="/products">Back to Products</Link>
      </div>
    );
  }

  return (
    <main className="product-details-page container">
      <Link to="/products" className="back-link">
        ← Back to Products
      </Link>

      <div className="product-details">
        <div className="details-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="details-info">
          <p className="product-category">
            {product.category}
          </p>

          <h1>{product.title}</h1>

          <div className="details-rating">
            ★ {product.rating.rate.toFixed(1)}
            ({product.rating.count} reviews)
          </div>

          <h2 className="details-price">
            ${product.price.toFixed(2)}
          </h2>

          <p className="details-description">
            {product.description}
          </p>

          <button
            className={`add-cart-button ${added ? "added" : ""}`}
            onClick={handleAddToCart}
          >
            {added ? "Added ✓" : "Add to Cart"}
          </button>

          <p className="details-note">
            Easy shopping, all in one place.
          </p>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
