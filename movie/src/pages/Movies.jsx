
import { useEffect, useState } from "react";
import api from "../services/movieApi";
import MovieCard from "../components/MovieCard";
import Loader from "../components/Loader";
import CategoryFilter from "../components/CategoryFilter";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchMovies = async (query = "", category = "all") => {
    try {
      setLoading(true);
      setError("");

      let endpoint = "/catalog/movie/top";

      if (query.trim()) {
        endpoint += `/search=${encodeURIComponent(query.trim())}`;
      } else if (category !== "all") {
        endpoint += `/genre=${encodeURIComponent(category)}`;
      }

      const response = await api.get(`${endpoint}.json`);

      setMovies(response.data.metas || []);
    } catch (err) {
      console.error(err);
      setError("Unable to load movies. Please try again.");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();

    if (!search.trim()) {
      setError("Please enter a movie name.");
      return;
    }

    fetchMovies(search);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setSearch("");
    fetchMovies("", category);
  };

  return (
    <div className="movies-page">
      <div className="movies-header">
        <h1>Explore Movies</h1>

        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Search movies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button type="submit">Search</button>
        </form>
      </div>

      <CategoryFilter
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
      />

      {loading && <Loader />}

      {error && (
        <p className="error-message">{error}</p>
      )}

      {!loading && !error && (
        <div className="movie-grid">
          {movies.length > 0 ? (
            movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))
          ) : (
            <p className="no-movies">No movies found.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default Movies;
