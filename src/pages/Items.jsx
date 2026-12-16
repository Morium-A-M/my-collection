import { useState } from "react";
import { items } from "../data/items.js";
import ItemCard from "../components/ItemCard.jsx";

function Items() {
  const [search, setSearch] = useState("");

  const filtered = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Places I'd Love to Visit</h1>

      <input
        type="text"
        placeholder="Search places..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <p>Showing {filtered.length} of {items.length}</p>

      {filtered.length === 0 && <p>Nothing found.</p>}

      <div className="grid">
        {filtered.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

export default Items;