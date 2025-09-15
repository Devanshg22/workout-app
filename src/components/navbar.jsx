
import '../css/navbar.css'

import React from "react";
// import "./Navbar.css";

function Navbar({ searchTerm, setSearchTerm }) {
  return (
    <nav className="navbar">
      <div className="navbar-title">Devansh's Workout App</div>
      <div className="navbar-search">
        <input
          type="text"
          placeholder="Search exercises..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>
      <ul className="navbar-links">
        <li><a href="/">Home</a></li>
        <li><a href="/about">About</a></li>
      </ul>
    </nav>
  );
}




export default Navbar;
