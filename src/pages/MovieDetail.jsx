import { useParams, Link } from "react-router-dom";
import useFetch from "../hooks/useFetch.js";

function MovieDetail() {
  const { id } = useParams()
  const {data: movie, loading, error } = useFetch(
    `https://api.themoviedb.org/3/movie/${id}?api_key=3bd456e35b948fd0fe55d030e0b5e34b`
  );

  if (loading) return <p style={{ textAlign: "center" }}>Cargando pelicula {id}...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <div
        style={{
          backgroundColor: "#f8f9fa",
          borderRadius: 12,
          padding: "2rem",
          marginTop: "1rem",
        }}
      >
        <Link
        to="/"
        style={{ color: "#000000", textDecoration: "none", marginBottom: "1rem", display: "inline-block" }}
      >
        ← Volver a peliculas
      </Link>

        {/* TÍTULO */}
        <h1 style={{ marginTop: 0 }}>{movie?.title}</h1>

        {/* IMAGEN */}
        <img
          style={{
            width: "50%",
            marginBottom: "1rem",
          }}

          src={`https://image.tmdb.org/t/p/w500${movie?.poster_path}`}
          alt={movie?.title}

        />

        {/* INFORMACIÓN*/}

        <div style={{ lineHeight: "1.3" }}>
          <p>Puntuación:{movie?.vote_average}</p>
          <p>Fecha de estreno: {movie?.release_date}</p>
          <p>País de origen: {movie?.origin_country}</p>
          <p>Sinopsis:</p>
          <p>{movie?.overview}</p>
          
        </div>
      </div>
  );
}

export default MovieDetail;