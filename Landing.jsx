import { useNavigate } from "react-router-dom";
import "../styles/landing.css";

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <div className="landing-overlay">
        <div className="landing-header">
          <img
            src="/logo/netflix-logo.png"
            alt="Netflix Logo"
            className="landing-logo"
          />

          <button
            className="header-signin-btn"
            onClick={() => navigate("/login")}
          >
            Sign In
          </button>
        </div>

        <div className="landing-content">
          <h1>Unlimited movies, TV shows and more.</h1>
          <h2>Watch anywhere. Cancel anytime.</h2>
          <p>Ready to watch? Click below to sign in and explore StreamFlix.</p>

          <button
            className="get-started-btn"
            onClick={() => navigate("/login")}
          >
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}

export default Landing;