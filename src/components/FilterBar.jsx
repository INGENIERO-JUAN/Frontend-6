export default function FilterBar({ filter, onChange }) {
  return (
    <div className="filters">
      <button
        type="button"
        className={`filter-btn ${filter === "all" ? "active" : ""}`}
        onClick={() => onChange("all")}
      >
        All Products
      </button>

      <button
        type="button"
        className={`filter-btn ${filter === "available" ? "active" : ""}`}
        onClick={() => onChange("available")}
      >
        Available Now
      </button>
    </div>
  );
}