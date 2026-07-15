import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>🌱 Smart Agriculture Management System</h1>

      <p>Welcome to our Final Year Project</p>

      <Link to="/login">
        <button>Login</button>
      </Link>

      <br /><br />

      <Link to="/register">
        <button>Register</button>
      </Link>
    </div>
  );
}

export default Home;