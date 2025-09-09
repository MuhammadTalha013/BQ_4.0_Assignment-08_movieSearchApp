import React from "react";

export default function Pagination({ page, totalResults, onPage }) {
  const totalPages = Math.max(1, Math.ceil((Number(totalResults) || 0) / 10));
  const canPrev = page > 1;
  const canNext = page < totalPages;

  if (totalPages <= 1) return null;

  return (
    <nav className="mt-6 flex items-center justify-center gap-2" aria-label="Pagination">
      <button
        onClick={() => canPrev && onPage(page - 1)}
        disabled={!canPrev}
        className="rounded-xl border px-3 py-2 text-sm disabled:opacity-40"
      >
        Prev
      </button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).slice(Math.max(0, page - 3), page + 2).map((p) => (
        <button
          key={p}
          onClick={() => onPage(p)}
          className={`rounded-xl border px-3 py-2 text-sm ${p === page ? "bg-black text-white" : ""}`}
          aria-current={p === page ? "page" : undefined}
        >
          {p}
        </button>
      ))}
      <button
        onClick={() => canNext && onPage(page + 1)}
        disabled={!canNext}
        className="rounded-xl border px-3 py-2 text-sm disabled:opacity-40"
      >
        Next
      </button>
    </nav>
  );
}