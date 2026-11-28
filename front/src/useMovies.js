import { useState, useEffect } from "react";

const API_URL = "http://127.0.0.1:8000/api";

export function useMovies(query) {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(
    function () {
      const controller = new AbortController();
      const trimmedQuery = query.trim();

      if (trimmedQuery.length === 0) {
        setMovies([]);
        setError("");
        return;
      }

      if (trimmedQuery.length < 3) {
        setMovies([]);
        setError("Write at least 3 letters");
        return;
      }

      async function fetchMovies() {
        try {
          setIsLoading(true);
          setError("");

          const res = await fetch(
            `${API_URL}/movies/search?q=${encodeURIComponent(trimmedQuery)}`,
            {
              signal: controller.signal,
              headers: { Accept: "application/json" },
            },
          );

          const data = await res.json();

          if (!res.ok || data.Response === "False") {
            throw new Error(data.Error || data.message || "Movie not found");
          }

          setMovies(data.Search || []);
          setError("");
        } catch (err) {
          if (err.name !== "AbortError") {
            setError(err.message);
          }
        } finally {
          setIsLoading(false);
        }
      }

      fetchMovies();

      return function () {
        controller.abort();
      };
    },
    [query],
  );

  return { movies, isLoading, error };
}
