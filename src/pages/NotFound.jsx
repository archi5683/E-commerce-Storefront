import { Link } from "react-router-dom";
import "./NotFound.css";

function NotFound() {
  return (
    <main className="not-found-page container">
      <div className="not-found-content">
        <p className="section-tagline">OOPS! WRONG TURN?</p>

        <h1>404</h1>

        <h2>Looks like this page is out of stock!</h2>

        <p>
          The page you're looking for doesn't exist or may have been moved.
          Don't worry, there's plenty more to explore.
        </p>

        <div className="not-found-actions">
          <Link to="/" className="home-button">
            Back to Home
          </Link>

          <Link to="/products" className="browse-button">
            Browse Products
          </Link>
        </div>
      </div>
    </main>
  );
}

export default NotFound;