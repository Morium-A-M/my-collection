import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div>
      <h1>404 - Page not found</h1>
      <p>This page does not exist.</p>
      <Link className="button" to="/">Go home</Link>
    </div>
  );
}

export default NotFound;