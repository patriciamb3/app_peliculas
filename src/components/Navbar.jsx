import {Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        backgroundColor: "#3c6788",
        padding: "1rem 2rem",
        display: "flex",
        gap: "1.5rem",
        alignItems: "center",
      }}
    >
      <Link
        to="/"
        style={{ color: "white", textDecoration: "none", fontWeight: "bold", fontSize: "1.5rem" }}
      >
        Peliculas
      </Link>

      <NavLink
        to="/"
        style={({ isActive }) => ({
          color: isActive ? "#ffffff" : "#0c0c0c",
          textDecoration: "none",
          fontSize: "1rem"
        })}
      >
        Peliculas Populares
      </NavLink>
      <NavLink
        to="/search"
        style={({ isActive }) => ({
          color: isActive ? "#ffffff" : "#ffffff",
          textDecoration: "none",
          fontSize: "1rem"
        })}
      >
        Buscador
      </NavLink>
    </nav>
  );
}

export default Navbar;