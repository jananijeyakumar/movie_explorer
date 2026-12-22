
import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  const poster = movie.poster || "";
  const title = movie.name || "Unknown Movie";
  const year = movie.releaseInfo || "Release date unavailable";

  return (
    <div className="movie-card">
      <div className="movie-image">
        {poster ? (
          <img src={poster} alt={title} />
        ) : (
          <div className="no-image">No Image</div>
        )}
      </div>

      <div className="movie-info">
        <h2>{title}</h2>

        <p className="movie-category">{year}</p>

        <div className="movie-rating">
          ⭐ Rating unavailable
        </div>

        <Link
          to={`/movies/${encodeURIComponent(movie.id)}`}
          className="details-button"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default MovieCard;
