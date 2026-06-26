// import { useNavigate } from "react-router-dom";

// function HeroBanner({ movie }) {
//   const navigate = useNavigate();

//   return (
//     <div
//       className="hero-banner"
//       style={{
//         backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.85), rgba(0,0,0,0.25)), url(${movie.image})`,
//       }}
//     >
//       <div className="hero-content">
//         <h2>{movie.title}</h2>
//         <p className="hero-meta">
//           {movie.year} • {movie.rating} • {movie.duration}
//         </p>
//         <p>{movie.description}</p>
//         <div className="hero-buttons">
//           <button onClick={() => navigate(`/watch/${movie.id}`)}>▶ Play</button>
//           <button className="secondary-btn">+ My List</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default HeroBanner;

import { useNavigate } from "react-router-dom";

function HeroBanner({ movie, onAddToList, isInList }) {
  const navigate = useNavigate();

  return (
    <div
      className="hero-banner premium-hero"
      style={{
        backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.88), rgba(0,0,0,0.3)), url(${movie.image})`,
      }}
    >
      <div className="hero-content">
        <span className="featured-badge">#1 in India Today</span>
        <h2>{movie.title}</h2>
        <p className="hero-meta">
          {movie.year} • {movie.rating} • {movie.duration}
        </p>
        <p>{movie.description}</p>

        <div className="hero-buttons">
          <button onClick={() => navigate(`/watch/${movie.id}`)}>▶ Play</button>
          <button
            className="secondary-btn"
            onClick={() => onAddToList(movie)}
          >
            {isInList ? "✓ Added" : "+ My List"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default HeroBanner;