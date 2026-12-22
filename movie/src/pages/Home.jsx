import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>
            Discover Your Next
            <span> Favorite Movie</span>
          </h1>
          <p>
            Search, explore and discover amazing movies
            all in one place.
          </p>
          <Link to="/movies" className="hero-button">
            Explore Movies
          </Link>
        </div>
      </section>
      <section className="features">
        <div className="feature-card">
          <div className="feature-icon">🔍</div>
          <h3>Search Movies</h3>
          <p>
            Find your favorite movies quickly and easily.
          </p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">⭐</div>
          <h3>Movie Ratings</h3>
          <p>
            Check ratings and discover highly rated movies.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">🎬</div>
          <h3>Movie Details</h3>
          <p>
            Explore genres, descriptions and movie details.
          </p>
        </div>
      </section>
    </div>
  );
}
export default Home;