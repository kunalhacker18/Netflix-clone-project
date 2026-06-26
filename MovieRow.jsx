// import MovieCard from "./MovieCard";

// function MovieRow({ title, movies }) {
//   return (
//     <section className="movie-row">
//       <h3>{title}</h3>
//       <div className="movie-row-container">
//         {movies.map((movie) => (
//           <MovieCard key={movie.id} movie={movie} />
//         ))}
//       </div>
//     </section>
//   );
// }

// export default MovieRow;

import MovieCard from "./MovieCard";

function MovieRow({ title, movies, onAddToList, myList, showRank = false }) {
  return (
    <section className="movie-row">
      <h3>{title}</h3>
      <div className="movie-row-container">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onAddToList={onAddToList}
            isInList={myList.some((item) => item.id === movie.id)}
            showRank={showRank}
          />
        ))}
      </div>
    </section>
  );
}

export default MovieRow;