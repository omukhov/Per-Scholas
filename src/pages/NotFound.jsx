// Import Link from React Router.
// Link returns the user home without refreshing the page.
import { Link } from "react-router-dom";

// NotFound appears when the URL does not match
// any route defined in App.jsx.
export default function NotFound() {
  return (
    <main className="not-found-page">
      {/* 404 is the standard code for a missing webpage */}
      <h1>404</h1>

      <h2>Page Not Found</h2>

      <p>
        Sorry, the page you are looking for does not exist.
      </p>

      {/* Return the user to the home page */}
      <Link to="/">Return to Home</Link>
    </main>
  );
}