import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/movieApi";
import Loader from "../components/Loader";
function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const fetchMovieDetails = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await api.get(`/movie/${id}`);
      setMovie(response.data);
    } catch (err) {
      setError(
        err.response?.data?.code === "TMDB_NOT_CONFIGURED"
          ? "Live movie data is unavailable until the movie service is configured."
          : "Unable to load movie details. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchMovieDetails();
  }, [id]);
  if (loading) {
    return <Loader />;
  }
  if (error) {
    return (
      <p className="error-message">
        {error}
      </p>
    );
  }
  if (!movie) {
    return null;
  }
  return (
    <div className="movie-details-page">
      <Link to="/movies" className="back-button">
        ← Back to Movies
      </Link>
      <div className="movie-details">
        <div className="movie-details-image">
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
        <div className="movie-details-info">
          <h1>{movie.title}</h1>
          <div className="movie-detail-rating">
            ⭐ {movie.vote_average?.toFixed(1) || "N/A"} / 10
          </div>
          <p className="movie-release-date">
            📅 Release Date:{" "}
            {movie.release_date || "Not available"}
          </p>
          <div className="movie-genres">
            <h3>Genres</h3>
            <div className="genre-list">
              {movie.genres?.map((genre) => (
                <span key={genre.id} className="genre">
                  {genre.name}
                </span>
              ))}
            </div>
          </div>
          <div className="movie-overview">
            <h3>Overview</h3>
            <p>
              {movie.overview || "No overview available."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
export default MovieDetails;