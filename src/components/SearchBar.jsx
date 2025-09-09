import React from "react";

export default function SearchBar({ query, setQuery, onSubmit }) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.();
      }}
      className="flex w-full items-center gap-2 rounded-2xl border bg-white p-2"
      role="search"
    >
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search movies (e.g., Interstellar)"
        className="h-10 w-full bg-transparent px-2 text-base outline-none placeholder:opacity-60"
        aria-label="Search movies"
      />
      <button
        type="submit"
        className="rounded-xl bg-black px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
      >
        Search
      </button>
    </form>
  );
}