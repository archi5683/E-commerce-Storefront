
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const categories = [
  {
    name: "Electronics",
    apiCategory: "electronics",
  },
  {
    name: "Jewellery",
    apiCategory: "jewelery",
  },
  {
    name: "Men's Clothing",
    apiCategory: "men's clothing",
  },
  {
    name: "Women's Clothing",
    apiCategory: "women's clothing",
  },
];

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load products");
        }
        return response.json();
      })
      .then((data) => setProducts(data))
      .catch((error) =>
        console.log("Error loading categories:", error)
      );
  }, []);

  return (
    <div className="home-page">
      <section className="hero-section container">
        <div className="hero-content">
          <p className="hero-tagline">Welcome to ShopSphere!</p>

          <h1>
            Find your favourite
            <br />
            products here.
          </h1>

          <p className="hero-description">
            Looking for something new? Explore our collection
            of clothing, electronics, jewellery and more.
            Find products you like, all in one place.
          </p>

          <Link to="/products" className="hero-button">
            Explore Products →
          </Link>
        </div>

        <div className="hero-image">
          <img src="/images/hero-banner.jpg" alt="Shopping collection" />
        </div>
      </section>

      <section className="category-section container">
        <div className="category-heading">
          <div>
            <p className="section-tagline">BROWSE BY CATEGORY</p>
            <h2>Explore our collections</h2>
            <p>
              Find something you love in our different collections.
            </p>
          </div>
        </div>

        <div className="category-grid">
          {categories.map((category) => {
            const product = products.find(
              (item) => item.category === category.apiCategory
            );

            return (
              <Link
                to={`/products/category/${encodeURIComponent(
                  category.apiCategory
                )}`}
                className="category-card"
                key={category.name}
              >
                <div className="category-image">
                  {product && (
                    <img
                      src={product.image}
                      alt={category.name}
                    />
                  )}
                </div>

                <div className="category-card-info">
                  <h3>{category.name}</h3>
                  <span>Explore →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default Home;
