import React from "react";

export default function ErrorBanner({ message, onClose }) {
  if (!message) return null;
  return (
    <div className="relative mt-4 rounded-2xl border border-red-300/60 bg-red-50 p-4 text-red-900">
      <div className="flex items-start gap-2">
        <div className="flex-1">
          <p className="font-medium">Something went wrong</p>
          <p className="text-sm opacity-90">{message}</p>
        </div>
        <button onClick={onClose} className="rounded-full p-1 hover:bg-red-200/50" aria-label="Dismiss">
          ✕
        </button>
      </div>
    </div>
  );
}