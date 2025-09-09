import React from "react";

export default function EmptyState({ title = "Start typing to search", subtitle = "Try a popular title like 'Inception' or 'Spirited Away'" }) {
  return (
    <div className="mx-auto max-w-md text-center">
      <h4 className="text-lg font-semibold">{title}</h4>
      <p className="opacity-70">{subtitle}</p>
    </div>
  );
}