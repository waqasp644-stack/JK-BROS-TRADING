import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="section">
      <div className="container empty-state">
        <h2>Page not found</h2>

        <Link to="/">
          Return home
        </Link>
      </div>
    </section>
  );
}