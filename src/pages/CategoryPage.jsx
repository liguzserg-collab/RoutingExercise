import { Link, useParams } from 'react-router-dom';
import { celestialObjects } from '../data.js';
import NavigateBackButton from '../components/NavigateBackButton.jsx';

function CategoryPage() {
  const { categoryId } = useParams();
  const category = celestialObjects.find((item) => item.id === categoryId);

  if (!category) {
    return (
      <section className="page page-not-found">
        <h1>Category not found</h1>
        <p>We couldn&apos;t locate that category. Please try a different one.</p>
        <NavigateBackButton />
      </section>
    );
  }

  return (
    <section className="page page-category">
      <div className="page-header">
        <div>
          <h1>{category.title}</h1>
          <p>{category.description}</p>
        </div>
        <NavigateBackButton />
      </div>
      <div className="item-grid">
        {category.items.map((item) => (
          <article key={item.id} className="item-card">
            <h2>{item.name}</h2>
            <p>{item.content.slice(0, 100)}...</p>
            <Link className="button" to={`/category/${category.id}/item/${item.id}`}>
              Learn more
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export default CategoryPage;
