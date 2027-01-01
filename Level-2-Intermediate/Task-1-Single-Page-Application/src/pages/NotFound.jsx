import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="not-found section-container">
      <span>404</span>
      <h1>Looks like this page wandered off.</h1>
      <p>The page you are looking for does not exist.</p>
      <Link className="button" to="/">Back to home</Link>
    </section>
  );
}