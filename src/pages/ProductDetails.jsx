
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  const { addToCart } = useCart();

  useEffect(() => {
    setLoading(true);
    setError("");

    fetch(`https://dummyjson.com/products/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Product not found");
        }
        return response.json();
      })
      .then((data) => {
        setProduct(data);
        setSelectedImage(data.images?.[0] || data.thumbnail);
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

  const discountedPrice =
    product.price * (1 - product.discountPercentage / 100);

  return (
    <main className="product-details-page container">
      <Link to="/products" className="back-link">
        ← Back to Products
      </Link>

      <div className="product-details">

        <div className="details-gallery">
          <div className="details-image">
            <img
              src={selectedImage || product.thumbnail}
              alt={product.title}
            />
          </div>

          <div className="details-thumbnails">
            {product.images?.map((image, index) => (
              <button
                key={index}
                className={`thumbnail-button ${
                  selectedImage === image ? "active" : ""
                }`}
                onClick={() => setSelectedImage(image)}
              >
                <img src={image} alt={`${product.title} ${index + 1}`} />
              </button>
            ))}
          </div>
        </div>

        <div className="details-info">
          <p className="product-category">
            {product.category.replace(/-/g, " ")}
          </p>

          <h1>{product.title}</h1>

          <div className="details-rating">
            ★ {product.rating.toFixed(1)} ({product.reviews.length} reviews)
          </div>

          <div className="details-price-section">
            <h2 className="details-price">
              ${discountedPrice.toFixed(2)}
            </h2>

            <span className="details-original-price">
              ${product.price.toFixed(2)}
            </span>

            <span className="details-discount">
              {product.discountPercentage.toFixed(1)}% OFF
            </span>
          </div>

          <p className="details-description">
            {product.description}
          </p>

          <p className="details-stock">
            {product.stock > 0
              ? `${product.stock} items in stock`
              : "Out of stock"}
          </p>

          <button
            className={`add-cart-button ${added ? "added" : ""}`}
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
          >
            {product.stock <= 0
              ? "Out of Stock"
              : added
              ? "Added ✓"
              : "Add to Cart"}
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
