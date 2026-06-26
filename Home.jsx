// import Navbar from "../components/Navbar";
// import HeroBanner from "../components/HeroBanner";
// import MovieRow from "../components/MovieRow";
// import movies from "../data/movies";
// import "../styles/home.css";

// function Home() {
//   const trending = movies.filter((movie) => movie.category === "Trending Now");
//   const action = movies.filter((movie) => movie.category === "Action");
//   const scifi = movies.filter((movie) => movie.category === "Sci-Fi");
//   const drama = movies.filter((movie) => movie.category === "Drama");

//   return (
//     <div className="home-page">
//       <Navbar />
//       <HeroBanner movie={movies[0]} />
//       <div className="rows-wrapper">
//         <MovieRow title="Trending Now" movies={trending} />
//         <MovieRow title="Action Blockbusters" movies={action} />
//         <MovieRow title="Sci-Fi Adventures" movies={scifi} />
//         <MovieRow title="Drama Picks" movies={drama} />
//       </div>
//     </div>
//   );
// }

// export default Home;


import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import HeroBanner from "../components/HeroBanner";
import MovieRow from "../components/MovieRow";
import movies from "../data/movies";
import "../styles/home.css";

function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [myList, setMyList] = useState(() => {
    return JSON.parse(localStorage.getItem("streamflixMyList")) || [];
  });

  useEffect(() => {
    localStorage.setItem("streamflixMyList", JSON.stringify(myList));
  }, [myList]);

  const addToList = (movie) => {
    const exists = myList.some((item) => item.id === movie.id);

    if (!exists) {
      setMyList([...myList, movie]);
    }
  };

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const trending = filteredMovies.filter((movie) => movie.category === "Trending Now");
  const action = filteredMovies.filter((movie) => movie.category === "Action");
  const scifi = filteredMovies.filter((movie) => movie.category === "Sci-Fi");
  const drama = filteredMovies.filter((movie) => movie.category === "Drama");
  const top10 = [...filteredMovies].sort((a, b) => a.rank - b.rank).slice(0, 10);

  return (
    <div className="home-page">
      <Navbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <HeroBanner
        movie={filteredMovies[0] || movies[0]}
        onAddToList={addToList}
        isInList={myList.some((item) => item.id === (filteredMovies[0] || movies[0]).id)}
      />

      <div className="rows-wrapper">
        {myList.length > 0 && (
          <MovieRow
            title="My List"
            movies={myList}
            onAddToList={addToList}
            myList={myList}
          />
        )}

        <MovieRow
          title="Top 10 in India Today"
          movies={top10}
          onAddToList={addToList}
          myList={myList}
          showRank={true}
        />

        <MovieRow
          title="Trending Now"
          movies={trending}
          onAddToList={addToList}
          myList={myList}
        />

        <MovieRow
          title="Action Blockbusters"
          movies={action}
          onAddToList={addToList}
          myList={myList}
        />

        <MovieRow
          title="Sci-Fi Adventures"
          movies={scifi}
          onAddToList={addToList}
          myList={myList}
        />

        <MovieRow
          title="Drama Picks"
          movies={drama}
          onAddToList={addToList}
          myList={myList}
        />
      </div>
    </div>
  );
}

export default Home;