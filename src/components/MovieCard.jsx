import React from "react";

export default function MovieCard({ movie }) {
  const poster = movie.Poster && movie.Poster !== "N/A" ? movie.Poster : undefined;
  return (
    <div className="group relative overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:shadow-md">
      <div className="aspect-[2/3] w-full overflow-hidden bg-zinc-100">
        {poster ? (
          <img src={poster} alt={`${movie.Title} poster`} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-zinc-400">
            <span className="text-sm">No Image</span>
          </div>
        )}
      </div>
      <div className="flex flex-col gap-1 p-3">
        <h3 className="line-clamp-2 text-base font-semibold leading-snug">{movie.Title}</h3>
        <p className="text-sm opacity-70">{movie.Year} · {movie.Type?.toUpperCase?.()}</p>
      </div>
    </div>
  );
}
