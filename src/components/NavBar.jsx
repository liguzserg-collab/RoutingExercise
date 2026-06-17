import { NavLink } from 'react-router-dom';
import { celestialObjects } from '../data.js';

function NavBar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">Cosmic Encyclopedia</div>
      <div className="navbar-links">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
          Home
        </NavLink>
        {celestialObjects.map((category) => (
          <NavLink
            key={category.id}
            to={`/category/${category.id}`}
            className={({ isActive }) => isActive ? 'active' : ''}
          >
            {category.title}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default NavBar;
