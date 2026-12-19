"use client";
import { useState } from "react";
import archive from "./archive.json";
import { Stories } from "./ui";
export default function Archive() {
  const [category, setCategory] = useState("All");
  const categories = ["All", "Workshops", "Industry visits", "Panels"];
  const items = archive.filter(
    (e) =>
      category === "All" ||
      e.kind.toLowerCase().includes(category.slice(0, -1).toLowerCase()),
  );
  return (
    <>
      <div className="filters" role="group" aria-label="Filter past events">
        {categories.map((c) => (
          <button
            key={c}
            aria-pressed={category === c}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <Stories items={items} />
    </>
  );
}
