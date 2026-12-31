
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import "./Products.css";
import { useCart } from "../context/CartContext";

function Products() {
  const { categoryName } = useParams();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("default");
  const [error, setError] = useState("");
  const [addedProductId, setAddedProductId] = useState(null);

  const { addToCart } = useCart();

  useEffect(() => {
    setLoading(true);
    setError("");

    let apiUrl = "https://fakestoreapi.com/products";

    if (categoryName) {
      apiUrl = `https://fakestoreapi.com/products/category/${encodeURIComponent(
        categoryName
      )}`;
    }

    fetch(apiUrl)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load products");
        }
        return response.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Unable to load products. Please try again.");
        setLoading(false);
      });
  }, [categoryName]);

  const pageTitle = categoryName
    ? categoryName
        .replace(/-/g, " ")
        .replace(/\b\w/g, (letter) => letter.toUpperCase())
    : "All Products";

  const filteredProducts = products
    .filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortOrder === "low-high") {
        return a.price - b.price;
      }

      if (sortOrder === "high-low") {
        return b.price - a.price;
      }

      return 0;
    });

  function handleAddToCart(product) {
    addToCart(product);
    setAddedProductId(product.id);

    setTimeout(() => {
      setAddedProductId(null);
    }, 1500);
  }

  if (loading) {
    return (
      <div className="products-message">
        Loading products...
      </div>
    );
  }

  if (error) {
    return (
      <div className="products-message">
        {error}
      </div>
    );
  }

  return (
    <main className="products-page container">
      <div className="products-heading">
        <p className="section-tagline">
          THE SHOPSPHERE COLLECTION
        </p>

        <h1>{pageTitle}</h1>

        <p>Take a look around and find something you love.</p>
      </div>

      <div className="products-toolbar">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          value={sortOrder}
          onChange={(event) => setSortOrder(event.target.value)}
        >
          <option value="default">Default sorting</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
        </select>
      </div>

      <div className="products-count">
        Showing {filteredProducts.length} of {products.length} products
      </div>

      {filteredProducts.length === 0 ? (
        <div className="products-message">
          No products found. Try another search.
        </div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <Link to={`/product/${product.id}`}>
                <div className="product-image">
                  <img src={product.image} alt={product.title} />
                </div>
              </Link>

              <div className="product-info">
                <p className="product-category">
                  {product.category}
                </p>

                <Link to={`/product/${product.id}`}>
                  <h3>{product.title}</h3>
                </Link>

                <div className="product-bottom">
                  <span className="product-price">
                    ${product.price.toFixed(2)}
                  </span>

                  <span className="product-rating">
                    ★ {product.rating.rate.toFixed(1)}
                  </span>
                </div>

                <div className="product-actions">
                  <Link
                    to={`/product/${product.id}`}
                    className="view-product-button"
                  >
                    View Product
                  </Link>

                  <button
                    className={`add-cart-button ${
                      addedProductId === product.id ? "added" : ""
                    }`}
                    onClick={() => handleAddToCart(product)}
                  >
                    {addedProductId === product.id
                      ? "Added ✓"
                      : "Add to Cart"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default Products;
