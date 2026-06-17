import { useParams } from 'react-router-dom';
import { celestialObjects } from '../data.js';
import NavigateBackButton from '../components/NavigateBackButton.jsx';

function ContentPage() {
  const { categoryId, itemId } = useParams();
  const category = celestialObjects.find((item) => item.id === categoryId);
  const item = category?.items.find((entry) => entry.id === itemId);

  if (!category || !item) {
    return (
      <section className="page page-not-found">
        <h1>Content not found</h1>
        <p>That cosmic object could not be found. Please choose another path.</p>
        <NavigateBackButton />
      </section>
    );
  }

  return (
    <section className="page page-content">
      <div className="page-header">
        <div>
          <h1>{item.name}</h1>
          <p>{category.title}</p>
        </div>
        <NavigateBackButton />
      </div>
      <article className="content-card">
        <p>{item.content}</p>
      </article>
    </section>
  );
}

export default ContentPage;
