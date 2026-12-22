
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/movieApi";
import Loader from "../components/Loader";

function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(
          `/meta/movie/${encodeURIComponent(id)}.json`
        );

        setMovie(response.data.meta || null);
      } catch (err) {
        console.error(err);
        setError("Unable to load movie details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovieDetails();
  }, [id]);

  if (loading) return <Loader />;

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  if (!movie) return <p>Movie not found.</p>;

  return (
    <div className="movie-details-page">
      <Link to="/movies" className="back-button">
        ← Back to Movies
      </Link>

      <div className="movie-details">
        <div className="movie-details-image">
          {movie.poster ? (
            <img src={movie.poster} alt={movie.name} />
          ) : (
            <div className="no-image">No Image</div>
          )}
        </div>

        <div className="movie-details-info">
          <h1>{movie.name}</h1>

          <div className="movie-detail-rating">
            ⭐ Rating unavailable
          </div>

          <p className="movie-release-date">
            📅 Release Date: {movie.releaseInfo || "Not available"}
          </p>

          <div className="movie-genres">
            <h3>Genres</h3>
            <div className="genre-list">
              {movie.genres?.map((genre) => (
                <span key={genre} className="genre">
                  {genre}
                </span>
              ))}
            </div>
          </div>

          <div className="movie-overview">
            <h3>Overview</h3>
            <p>{movie.description || "No overview available."}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
