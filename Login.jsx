import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/auth.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("streamflixRegisteredUser"));

    if (!storedUser) {
      alert("No account found. Please sign up first.");
      return;
    }

    if (email === storedUser.email && password === storedUser.password) {
      localStorage.setItem("streamflixUser", JSON.stringify(storedUser));
      navigate("/home");
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-overlay">
        <div className="auth-box">
          <h1 className="auth-logo">NETFLIX</h1>
          <h2>Sign In</h2>
          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email or phone number"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit">Sign In</button>
          </form>
          <p>
            New to StreamFlix? <Link to="/signup">Sign up now</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;