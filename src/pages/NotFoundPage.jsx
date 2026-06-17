import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <section className="page page-not-found">
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist. Return to the homepage to continue exploring.</p>
      <Link className="button" to="/">
        Back to Home
      </Link>
    </section>
  );
}

export default NotFoundPage;
