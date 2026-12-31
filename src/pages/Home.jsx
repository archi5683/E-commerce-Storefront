
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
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
          <img
            src="/images/hero-banner.jpg"
            alt="Shopping collection"
          />
        </div>

      </section>

      <section className="category-intro container">
        <h2>Explore our collections</h2>
        <p>
          Browse through different categories and find
          something that suits you.
        </p>
      </section>

    </div>
  );
}

export default Home;
