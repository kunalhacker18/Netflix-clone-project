// import { useNavigate } from "react-router-dom";

// function MovieCard({ movie }) {
//   const navigate = useNavigate();

//   return (
//     <div className="movie-card" onClick={() => navigate(`/watch/${movie.id}`)}>
//       <img src={movie.image} alt={movie.title} />
//       <div className="movie-overlay">
//         <h4>{movie.title}</h4>
//         <p>{movie.year}</p>
//       </div>
//     </div>
//   );
// }

// export default MovieCard;

import { useNavigate } from "react-router-dom";

function MovieCard({ movie, onAddToList, isInList, showRank = false }) {
  const navigate = useNavigate();

  return (
    <div className="movie-card premium-card">
      {showRank && <div className="top-rank">{movie.rank}</div>}

      <img
        src={movie.image}
        alt={movie.title}
        onClick={() => navigate(`/watch/${movie.id}`)}
      />

      <div className="movie-overlay premium-overlay">
        <h4>{movie.title}</h4>
        <p>
          {movie.year} • {movie.rating}
        </p>

        <div className="card-actions">
          <button onClick={() => navigate(`/watch/${movie.id}`)}>▶</button>
          <button onClick={() => onAddToList(movie)}>
            {isInList ? "✓" : "+"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;