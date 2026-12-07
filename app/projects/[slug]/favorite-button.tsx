"use client";

import { useState } from "react";

export function FavoriteButton() {
  const [isFavorited, setIsFavorited] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setIsFavorited((prev) => !prev)}
      aria-pressed={isFavorited}
      className="rounded-md border px-4 py-2 text-sm font-medium transition"
    >
      {isFavorited ? "Favorited" : "Add to favorites"}
    </button>
  );
}