import React, { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import MovieGrid from "./components/MovieGrid";
import Pagination from "./components/Pagination";
import Spinner from "./components/Spinner";
import EmptyState from "./components/EmptyState";
import ErrorBanner from "./components/ErrorBanner";

const API_KEY = "af09bb63";

export default function App() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [movies, setMovies] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function run() {
      if (!query.trim()) {
        setMovies([]);
        setTotalResults(0);
        setError("");
        return;
      }
      setLoading(true);
      setError("");
      try {
        const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}&page=${page}&type=movie`;
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (data.Response === "False") throw new Error(data.Error || "Unknown error");
        setMovies(data.Search || []);
        setTotalResults(parseInt(data.totalResults || "0", 10));
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || String(err));
          setMovies([]);
          setTotalResults(0);
        }
      } finally {
        setLoading(false);
      }
    }

    run();
    return () => controller.abort();
  }, [query, page]);

  const handleSubmit = () => {
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 to-white p-4 text-zinc-900">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <header className="mb-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-black text-white">
              🎬
            </div>
            <div>
              <h1 className="text-2xl font-bold leading-tight">Movie Search</h1>
              <p className="text-sm opacity-70">React + Tailwind · useState · useEffect · Fetch API</p>
            </div>
          </div>
        </header>

        {/* Search */}
        <div className="sticky top-2 z-10 mb-6">
          <SearchBar query={query} setQuery={setQuery} onSubmit={handleSubmit} />
        </div>

        {/* Content */}
        {error && <ErrorBanner message={error} onClose={() => setError("")} />}

        {!query ? (
          <div className="mt-16">
            <EmptyState />
          </div>
        ) : loading ? (
          <Spinner />
        ) : movies.length === 0 ? (
          <div className="mt-16">
            <EmptyState title="No results found" subtitle="Try refining your search or check your spelling" />
          </div>
        ) : (
          <>
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm opacity-80">
                Showing <span className="font-semibold">{movies.length}</span> of {totalResults} results for
                <span className="mx-1 rounded-md bg-zinc-200 px-1.5 py-0.5 text-xs font-medium">{query}</span>
              </p>
            </div>
            <MovieGrid movies={movies} />
            <Pagination page={page} totalResults={totalResults} onPage={setPage} />
          </>
        )}

        {/* Footer */}
        <footer className="mt-16 grid place-items-center gap-2 pb-10 text-center text-sm opacity-70">
          <p>
            Built with <span className="font-medium">React</span> & <span className="font-medium">TailwindCSS</span>.
          </p>
          <p>
            Data: OMDb API. Get an API key.
          </p>
        </footer>
      </div>
    </div>
  );
}
