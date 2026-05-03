import useFetch from "./hooks/useFetch";
import { Link } from "react-router-dom";

export default function Movies() {
  const { data, loading, error } = useFetch(
    "https://api.themoviedb.org/3/movie/popular?api_key=3bd456e35b948fd0fe55d030e0b5e34b"
  );

  if (loading) return <p>Cargando películas...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <div style={{ fontFamily: "system-ui" }}>
      <h2>Películas populares</h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "1rem",
          justifyContent: "center",
        }}
      >
        {data?.results?.map((movie) => (
          <Link
            key={movie.id}
            to={`/movie/${movie.id}`}
            style={{
              width: "200px",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <div
              style={{
                textAlign: "center",
                transition: "transform 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.05)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              <img
                style={{ width: "100%", borderRadius: 8 }}
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
              />
              <p>{movie.title}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}