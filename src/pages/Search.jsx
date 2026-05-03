import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Search() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (query.length < 3) {
      setMovies([]);
      return;
    }

    const fetchMovies = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/search/movie?api_key=3bd456e35b948fd0fe55d030e0b5e34b&query=${query}`
        );

        const data = await response.json();
        setMovies(data.results || []);
      } catch (err) {
        setError("Error al buscar");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [query]);

  return (
    <div style={{ 
        maxWidth: "800px", 
        margin: "2rem auto", 
        fontFamily: "system-ui" 
        }}>
      <h1>Buscar película</h1>

      {/* INPUT */}
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Busca una película..."
        style={{ 
            width: "100%", 
            padding: "0.75rem", 
            marginBottom: "1rem",
            fontSize: "1rem",}}
      />

      {/* ESTADOS */}
      {query.length > 0 && query.length < 3 && (
        <p style={{ color: "#999" }}>Escribe al menos 3 caracteres...</p>
      )}

      {loading && <p>Buscando "{query}"...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* RESULTADOS */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
        {movies.map((movie) => (
          <Link
            key={movie.id}
            to={`/movie/${movie.id}`}
            style={{ width: "150px", textDecoration: "none", color: "black", fontSize:"0.9rem"}}
          >
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              style={{ width: "100%" }}
            />
            <p>{movie.title}</p>
          </Link>
        ))}
      </div>

      {/* SIN RESULTADOS */}
      {!loading && query.length >= 3 && movies.length === 0 && (
        <p style={{ textAlign: "center", marginTop: "1rem" }}>
          No se ha encontrado la pelicula
        </p>
      )}
    </div>
  );
}

export default Search;