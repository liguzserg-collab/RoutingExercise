import { Link } from 'react-router-dom';
import { celestialObjects } from '../data.js';

function HomePage() {
  return (
    <section className="page page-home">
      <h1>Welcome to the Cosmic Encyclopedia</h1>
      <p>Explore the wonders of space with guided pages on planets, stars, and galaxies.</p>
      <div className="category-list">
        {celestialObjects.map((category) => (
          <article key={category.id} className="category-card">
            <h2>{category.title}</h2>
            <p>{category.description}</p>
            <Link to={`/category/${category.id}`} className="button">
              Explore {category.title}
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export default HomePage;
