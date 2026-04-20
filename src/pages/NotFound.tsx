import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <p>Page not found</p>

      <Link to="/" className="home-btn">
        Go Back Home
      </Link>
    </div>
  );
}