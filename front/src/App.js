import { useCallback, useEffect, useRef, useState } from "react";
import StarRating from "./StarRating";
import AuthModal from "./AuthModal";
import { useKey } from "./useKey";
import { useMovies } from "./useMovies";

const API_URL = "http://127.0.0.1:8000/api";

const average = (arr) =>
  arr.length ? arr.reduce((acc, cur) => acc + cur / arr.length, 0) : 0;

export default function App() {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const { movies, isLoading, error } = useMovies(query);

  // Token and user stay in memory state (not localStorage)
  const [auth, setAuth] = useState({ user: null, token: null });
  const [authModalMode, setAuthModalMode] = useState(null); // "login" | "register" | null

  const [watched, setWatched] = useState([]);
  const [watchedError, setWatchedError] = useState("");

  const fetchFavorites = useCallback(async (token) => {
    if (!token) {
      setWatched([]);
      return;
    }

    try {
      setWatchedError("");
      const res = await fetch(`${API_URL}/favorites`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      if (!res.ok) {
        if (res.status === 401) {
          setAuth({ user: null, token: null });
          setWatched([]);
          return;
        }
        throw new Error("Could not load saved movies");
      }

      const data = await res.json();
      setWatched(Array.isArray(data) ? data : []);
    } catch (err) {
      setWatchedError(err.message);
    }
  }, []);

  useEffect(() => {
    fetchFavorites(auth.token);
  }, [auth.token, fetchFavorites]);

  function handleSelectMovie(id) {
    setSelectedId((selectedId) => (id === selectedId ? null : id));
  }

  function handleCloseMovie() {
    setSelectedId(null);
  }

  async function handleAddWatched(movie) {
    if (!auth.token) {
      setWatchedError("Please log in first to save movies to your list.");
      setAuthModalMode("login");
      return;
    }

    try {
      setWatchedError("");
      const res = await fetch(`${API_URL}/favorites`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${auth.token}`,
          Accept: "application/json",
        },
        body: JSON.stringify(movie),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to save movie");
      }

      setWatched((prev) => {
        const exists = prev.some((m) => m.imdbID === data.imdbID);
        return exists
          ? prev.map((m) => (m.imdbID === data.imdbID ? data : m))
          : [...prev, data];
      });
    } catch (err) {
      setWatchedError(err.message);
    }
  }

  async function handleDeleteWatched(id) {
    if (!auth.token) return;

    try {
      setWatchedError("");
      const res = await fetch(
        `${API_URL}/favorites/${encodeURIComponent(id)}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${auth.token}`,
            Accept: "application/json",
          },
        },
      );

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Failed to remove movie");
      }

      setWatched((prev) => prev.filter((movie) => movie.imdbID !== id));
    } catch (err) {
      setWatchedError(err.message);
    }
  }

  async function handleLogout() {
    if (auth.token) {
      try {
        await fetch(`${API_URL}/logout`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${auth.token}`,
            Accept: "application/json",
          },
        });
      } catch {
        // Ignore network errors during logout cleanup
      }
    }

    setAuth({ user: null, token: null });
    setWatched([]);
    setSelectedId(null);
    setWatchedError("");
  }

  return (
    <>
      <NavBar>
        <Search query={query} setQuery={setQuery} />
        <div className="nav-right">
          <NumResults movies={movies} query={query} isLoading={isLoading} />
          <AuthControls
            user={auth.user}
            onOpenAuth={(mode) => setAuthModalMode(mode)}
            onLogout={handleLogout}
          />
        </div>
      </NavBar>

      <Main>
        <Box>
          {isLoading && <Loader />}
          {!isLoading && !error && (
            <MovieList movies={movies} onSelectMovie={handleSelectMovie} />
          )}
          {error && <ErrorMessage message={error} />}
        </Box>

        <Box>
          {watchedError && <p className="inline-error">{watchedError}</p>}

          {!auth.user ? (
            <p className="guest-notice">
              Sign in to view and save your personal watched movies list.
            </p>
          ) : selectedId ? (
            <MovieDetails
              selectedId={selectedId}
              onCloseMovie={handleCloseMovie}
              onAddWatched={handleAddWatched}
              watched={watched}
            />
          ) : (
            <>
              <WatchedSummary watched={watched} />
              <WatchedMoviesList
                watched={watched}
                onDeleteWatched={handleDeleteWatched}
              />
            </>
          )}
        </Box>
      </Main>

      {authModalMode && (
        <AuthModal
          mode={authModalMode}
          onClose={() => setAuthModalMode(null)}
          onAuthSuccess={(sessionData) => setAuth(sessionData)}
        />
      )}
    </>
  );
}

function AuthControls({ user, onOpenAuth, onLogout }) {
  if (user) {
    return (
      <div className="auth-bar">
        <span className="auth-user">{user.name}</span>
        <button className="btn-auth" onClick={onLogout}>
          Logout
        </button>
      </div>
    );
  }

  return (
    <div className="auth-bar">
      <button className="btn-auth" onClick={() => onOpenAuth("login")}>
        Login
      </button>
      <button
        className="btn-auth btn-auth-outline"
        onClick={() => onOpenAuth("register")}
      >
        Sign Up
      </button>
    </div>
  );
}

function Loader() {
  return <p className="loader">Loading...</p>;
}

function ErrorMessage({ message }) {
  return (
    <p className="error">
      <span>⛔️</span> {message}
    </p>
  );
}

function NavBar({ children }) {
  return (
    <nav className="nav-bar">
      <Logo />
      {children}
    </nav>
  );
}

function Logo() {
  return (
    <div className="logo">
      <span role="img">🍿</span>
      <h1>CineStack</h1>
    </div>
  );
}

function Search({ query, setQuery }) {
  const inputEl = useRef(null);

  useKey("Enter", function () {
    if (document.activeElement === inputEl.current) return;
    inputEl.current.focus();
    setQuery("");
  });

  return (
    <input
      className="search"
      type="text"
      placeholder="Search movies..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      ref={inputEl}
    />
  );
}

function NumResults({ movies, query, isLoading }) {
  if (isLoading || query.trim().length === 0) return null;

  return (
    <p className="num-results">
      Found <strong>{movies.length}</strong> results
    </p>
  );
}

function Main({ children }) {
  return <main className="main">{children}</main>;
}

function Box({ children }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="box">
      <button className="btn-toggle" onClick={() => setIsOpen((open) => !open)}>
        {isOpen ? "–" : "+"}
      </button>

      {isOpen && children}
    </div>
  );
}

function MovieList({ movies, onSelectMovie }) {
  return (
    <ul className="list list-movies">
      {movies?.map((movie) => (
        <Movie movie={movie} key={movie.imdbID} onSelectMovie={onSelectMovie} />
      ))}
    </ul>
  );
}

function Movie({ movie, onSelectMovie }) {
  return (
    <li onClick={() => onSelectMovie(movie.imdbID)}>
      <img src={movie.Poster} alt={`${movie.Title} poster`} />
      <h3>{movie.Title}</h3>
      <div>
        <p>
          <span>🗓</span>
          <span>{movie.Year}</span>
        </p>
      </div>
    </li>
  );
}

function MovieDetails({ selectedId, onCloseMovie, onAddWatched, watched }) {
  const [movie, setMovie] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [userRating, setUserRating] = useState("");

  const countRef = useRef(0);

  useEffect(
    function () {
      if (userRating) countRef.current++;
    },
    [userRating],
  );

  const isWatched = watched.some((m) => m.imdbID === selectedId);
  const watchedUserRating = watched.find(
    (m) => m.imdbID === selectedId,
  )?.userRating;

  const {
    Title: title,
    Year: year,
    Poster: poster,
    Runtime: runtime,
    imdbRating,
    Plot: plot,
    Released: released,
    Actors: actors,
    Director: director,
    Genre: genre,
  } = movie;

  function handleAdd() {
    const parsedRuntime =
      Number(
        String(runtime || "")
          .split(" ")
          .at(0),
      ) || 0;
    const parsedImdb = Number(imdbRating) || 0;

    const newWatchedMovie = {
      imdbID: selectedId,
      title: title || "Untitled",
      year: year || "",
      poster: poster && poster !== "N/A" ? poster : "",
      imdbRating: parsedImdb,
      runtime: parsedRuntime,
      userRating: Number(userRating),
      countRatingDecisions: countRef.current,
    };

    onAddWatched(newWatchedMovie);
    onCloseMovie();
  }

  useKey("Escape", onCloseMovie);

  useEffect(
    function () {
      const controller = new AbortController();

      async function getMovieDetails() {
        try {
          setIsLoading(true);
          const res = await fetch(
            `${API_URL}/movies/details?i=${encodeURIComponent(selectedId)}`,
            {
              signal: controller.signal,
              headers: { Accept: "application/json" },
            },
          );
          const data = await res.json();
          setMovie(data);
        } catch (err) {
          if (err.name !== "AbortError") {
            setMovie({});
          }
        } finally {
          setIsLoading(false);
        }
      }

      getMovieDetails();

      return function () {
        controller.abort();
      };
    },
    [selectedId],
  );

  useEffect(
    function () {
      if (!title) return;
      document.title = `Movie | ${title}`;

      return function () {
        document.title = "usePopcorn";
      };
    },
    [title],
  );

  return (
    <div className="details">
      {isLoading ? (
        <Loader />
      ) : (
        <>
          <header>
            <button className="btn-back" onClick={onCloseMovie}>
              &larr;
            </button>
            <img src={poster} alt={`Poster of ${title || "movie"}`} />
            <div className="details-overview">
              <h2>{title}</h2>
              <p>
                {released} &bull; {runtime}
              </p>
              <p>{genre}</p>
              <p>
                <span>⭐️</span>
                {imdbRating} IMDb rating
              </p>
            </div>
          </header>

          <section>
            <div className="rating">
              {!isWatched ? (
                <>
                  <StarRating
                    maxRating={10}
                    size={24}
                    onSetRating={setUserRating}
                  />
                  {userRating > 0 && (
                    <button className="btn-add" onClick={handleAdd}>
                      + Add to list
                    </button>
                  )}
                </>
              ) : (
                <p>
                  You rated this movie {watchedUserRating} <span>⭐️</span>
                </p>
              )}
            </div>
            <p>
              <em>{plot}</em>
            </p>
            <p>Starring {actors}</p>
            <p>Directed by {director}</p>
          </section>
        </>
      )}
    </div>
  );
}

function WatchedSummary({ watched }) {
  const avgImdbRating = average(
    watched.map((movie) => Number(movie.imdbRating) || 0),
  );
  const avgUserRating = average(
    watched.map((movie) => Number(movie.userRating) || 0),
  );
  const avgRuntime = average(
    watched.map((movie) => Number(movie.runtime) || 0),
  );

  return (
    <div className="summary">
      <h2>Movies you watched</h2>
      <div>
        <p>
          <span>#️⃣</span>
          <span>{watched.length} movies</span>
        </p>
        <p>
          <span>⭐️</span>
          <span>{avgImdbRating.toFixed(2)}</span>
        </p>
        <p>
          <span>🌟</span>
          <span>{avgUserRating.toFixed(2)}</span>
        </p>
        <p>
          <span>⏳</span>
          <span>{Math.round(avgRuntime)} min</span>
        </p>
      </div>
    </div>
  );
}

function WatchedMoviesList({ watched, onDeleteWatched }) {
  return (
    <ul className="list">
      {watched.map((movie) => (
        <WatchedMovie
          movie={movie}
          key={movie.imdbID}
          onDeleteWatched={onDeleteWatched}
        />
      ))}
    </ul>
  );
}

function WatchedMovie({ movie, onDeleteWatched }) {
  return (
    <li>
      <img src={movie.poster} alt={`${movie.title} poster`} />
      <h3>{movie.title}</h3>
      <div>
        <p>
          <span>⭐️</span>
          <span>{movie.imdbRating}</span>
        </p>
        <p>
          <span>🌟</span>
          <span>{movie.userRating}</span>
        </p>
        <p>
          <span>⏳</span>
          <span>{movie.runtime} min</span>
        </p>

        <button
          className="btn-delete"
          onClick={() => onDeleteWatched(movie.imdbID)}
        >
          X
        </button>
      </div>
    </li>
  );
}
