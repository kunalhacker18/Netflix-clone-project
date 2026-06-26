// import { useNavigate } from "react-router-dom";

// function Navbar() {
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     localStorage.removeItem("streamflixUser");
//     navigate("/login");
//   };

//   return (
//     <nav className="navbar">
//       <div className="navbar-left">
//         <h1 className="logo">STREAMFLIX</h1>
//         <ul className="nav-links">
//           <li>Home</li>
//           <li>TV Shows</li>
//           <li>Movies</li>
//           <li>New & Popular</li>
//           <li>My List</li>
//         </ul>
//       </div>

//       <div className="navbar-right">
//         <button className="logout-btn" onClick={handleLogout}>
//           Logout
//         </button>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;

import { useNavigate } from "react-router-dom";

function Navbar({ searchTerm, setSearchTerm }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("streamflixUser");
    navigate("/login");
  };

  return (
    <nav className="navbar premium-navbar">
      <div className="navbar-left">
        <h1 className="logo">NETFLIX</h1>
        <ul className="nav-links">
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My List</li>
        </ul>
      </div>

      <div className="navbar-right premium-right">
        <input
          type="text"
          placeholder="Search titles..."
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="profile-avatar">K</div>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;