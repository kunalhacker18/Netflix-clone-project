import { useParams, useNavigate } from "react-router-dom";
import movies from "../data/movies";
import "../styles/watch.css";

function Watch() {
  const { id } = useParams();
  const navigate = useNavigate();

  const movie = movies.find((m) => m.id === Number(id));

  if (!movie) {
    return <h2 style={{ color: "white", padding: "40px" }}>Movie not found</h2>;
  }

  return (
    <div className="watch-page">
      <button className="back-btn" onClick={() => navigate("/home")}>
        ← Back
      </button>

      <div className="video-container">
        <video controls autoPlay width="100%">
          <source src={movie.video} type="video/mp4" />
          Your browser does not support video playback.
        </video>
      </div>

      <div className="watch-details">
        <h1>{movie.title}</h1>
        <p className="watch-meta">
          {movie.year} • {movie.rating} • {movie.duration}
        </p>
        <p>{movie.description}</p>
      </div>
    </div>
  );
}

export default Watch;