// const movies = [
//   {
//     id: 1,
//     title: "Red Horizon",
//     category: "Trending Now",
//     year: 2025,
//     rating: "U/A 16+",
//     duration: "2h 05m",
//     description:
//       "A futuristic survival thriller set on a broken planet where rebels fight for the last safe zone.",
//     image:
//       "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80",
//     video:
//       "https://www.w3schools.com/html/mov_bbb.mp4",
//   },
//   {
//     id: 2,
//     title: "Night Protocol",
//     category: "Trending Now",
//     year: 2024,
//     rating: "U/A 13+",
//     duration: "1h 48m",
//     description:
//       "A cybercrime investigator uncovers a conspiracy hidden deep inside a smart city network.",
//     image:
//       "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=800&q=80",
//     video:
//       "https://www.w3schools.com/html/movie.mp4",
//   },
//   {
//     id: 3,
//     title: "Shadow Empire",
//     category: "Action",
//     year: 2025,
//     rating: "U/A 16+",
//     duration: "2h 10m",
//     description:
//       "An ex-agent returns for one last mission to stop a global weapons syndicate.",
//     image:
//       "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=800&q=80",
//     video:
//       "https://www.w3schools.com/html/mov_bbb.mp4",
//   },
//   {
//     id: 4,
//     title: "Ocean Signal",
//     category: "Sci-Fi",
//     year: 2023,
//     rating: "U/A 7+",
//     duration: "1h 55m",
//     description:
//       "A team of explorers receives a mysterious transmission from beneath the sea.",
//     image:
//       "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=800&q=80",
//     video:
//       "https://www.w3schools.com/html/movie.mp4",
//   },
//   {
//     id: 5,
//     title: "Last Kingdom",
//     category: "Drama",
//     year: 2022,
//     rating: "U/A 13+",
//     duration: "2h 22m",
//     description:
//       "A royal family struggles to survive betrayal, politics, and war in a fading empire.",
//     image:
//       "https://images.unsplash.com/photo-1460881680858-30d872d5b530?auto=format&fit=crop&w=800&q=80",
//     video:
//       "https://www.w3schools.com/html/mov_bbb.mp4",
//   },
//   {
//     id: 6,
//     title: "Velocity X",
//     category: "Action",
//     year: 2024,
//     rating: "U/A 16+",
//     duration: "1h 59m",
//     description:
//       "Street racers uncover a criminal ring while competing in the most dangerous race of their lives.",
//     image:
//       "https://images.unsplash.com/photo-1502139214982-d0ad755818d8?auto=format&fit=crop&w=800&q=80",
//     video:
//       "https://www.w3schools.com/html/movie.mp4",
//   },
// ];

// export default movies;

const movies = [
  {
    id: 1,
    title: "Red Horizon",
    category: "Trending Now",
    year: 2025,
    rating: "U/A 16+",
    duration: "2h 05m",
    rank: 1,
    featured: true,
    description:
      "A futuristic survival thriller set on a broken planet where rebels fight for the last safe zone.",
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1000&q=80",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: 2,
    title: "Night Protocol",
    category: "Trending Now",
    year: 2024,
    rating: "U/A 13+",
    duration: "1h 48m",
    rank: 2,
    featured: true,
    description:
      "A cybercrime investigator uncovers a conspiracy hidden deep inside a smart city network.",
    image:
      "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1000&q=80",
    video: "https://www.w3schools.com/html/movie.mp4",
  },
  {
    id: 3,
    title: "Shadow Empire",
    category: "Action",
    year: 2025,
    rating: "U/A 16+",
    duration: "2h 10m",
    rank: 3,
    featured: false,
    description:
      "An ex-agent returns for one last mission to stop a global weapons syndicate.",
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1000&q=80",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: 4,
    title: "Ocean Signal",
    category: "Sci-Fi",
    year: 2023,
    rating: "U/A 7+",
    duration: "1h 55m",
    rank: 4,
    featured: false,
    description:
      "A team of explorers receives a mysterious transmission from beneath the sea.",
    image:
      "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=1000&q=80",
    video: "https://www.w3schools.com/html/movie.mp4",
  },
  {
    id: 5,
    title: "Last Kingdom",
    category: "Drama",
    year: 2022,
    rating: "U/A 13+",
    duration: "2h 22m",
    rank: 5,
    featured: false,
    description:
      "A royal family struggles to survive betrayal, politics, and war in a fading empire.",
    image:
      "https://images.unsplash.com/photo-1460881680858-30d872d5b530?auto=format&fit=crop&w=1000&q=80",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: 6,
    title: "Velocity X",
    category: "Action",
    year: 2024,
    rating: "U/A 16+",
    duration: "1h 59m",
    rank: 6,
    featured: false,
    description:
      "Street racers uncover a criminal ring while competing in the most dangerous race of their lives.",
    image:
      "https://images.unsplash.com/photo-1502139214982-d0ad755818d8?auto=format&fit=crop&w=1000&q=80",
    video: "https://www.w3schools.com/html/movie.mp4",
  },
  {
    id: 7,
    title: "Silent Orbit",
    category: "Sci-Fi",
    year: 2026,
    rating: "U/A 13+",
    duration: "2h 08m",
    rank: 7,
    featured: false,
    description:
      "A lost crew drifts beyond mapped space while a hidden signal leads them toward danger.",
    image:
      "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1000&q=80",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: 8,
    title: "Crimson Code",
    category: "Trending Now",
    year: 2025,
    rating: "U/A 16+",
    duration: "1h 51m",
    rank: 8,
    featured: false,
    description:
      "An elite hacker is pulled into a digital war after discovering a classified AI protocol.",
    image:
      "https://images.unsplash.com/photo-1518929458119-e5bf444c30f4?auto=format&fit=crop&w=1000&q=80",
    video: "https://www.w3schools.com/html/movie.mp4",
  },
  {
    id: 9,
    title: "Zero Hour",
    category: "Action",
    year: 2023,
    rating: "U/A 16+",
    duration: "2h 00m",
    rank: 9,
    featured: false,
    description:
      "A tactical rescue mission spirals into chaos when time itself becomes the enemy.",
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1000&q=80",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: 10,
    title: "Empire Fall",
    category: "Drama",
    year: 2024,
    rating: "U/A 13+",
    duration: "2h 18m",
    rank: 10,
    featured: false,
    description:
      "Power, betrayal, and legacy collide as a dynasty fights to survive its final chapter.",
    image:
      "https://images.unsplash.com/photo-1513106580091-1d82408b8cd6?auto=format&fit=crop&w=1000&q=80",
    video: "https://www.w3schools.com/html/movie.mp4",
  },
];

export default movies;