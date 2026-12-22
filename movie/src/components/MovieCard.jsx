import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <div className="movie-card">

      <div className="movie-image">
        {movie.poster_path ? (
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
          />
        ) : (
          <div className="no-image">
            No Image
          </div>
        )}
      </div>

      <div className="movie-info">

        <h2>{movie.title}</h2>

        <p className="movie-category">
          {movie.release_date || "Release date unavailable"}
        </p>

        <div className="movie-rating">
          ⭐ {movie.vote_average?.toFixed(1) || "N/A"}
        </div>

        <Link
          to={`/movies/${movie.id}`}
          className="details-button"
        >
          View Details
        </Link>

      </div>

    </div>
  );
}

export default MovieCard;