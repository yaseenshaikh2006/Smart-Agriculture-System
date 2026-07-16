import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-green-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold">
          🌱 Smart Agriculture
        </h1>

        <div className="space-x-6">
          <Link to="/" className="hover:text-green-200">
            Home
          </Link>

          <Link to="/dashboard" className="hover:text-green-200">
            Dashboard
          </Link>

          <Link to="/login" className="hover:text-green-200">
            Login
          </Link>

          <Link to="/register" className="hover:text-green-200">
            Register
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;