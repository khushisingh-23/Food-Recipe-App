import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md px-6 py-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
      <h1 className="text-2xl font-bold text-primary">🍽️ FoodieHub</h1>
      <div className="flex gap-4">
        <Link to="/" className="text-text hover:text-primary">Home</Link>
        <Link to="/recipes" className="text-text hover:text-primary">Recipes</Link>
        <Link to="/about" className="text-text hover:text-primary">About</Link>
        <Link to="/contact" className="text-text hover:text-primary">Contact</Link>
      </div>
    </nav>
  );
}

export default Navbar;