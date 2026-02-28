import { useEffect, useMemo, useState } from "react";
import "./App.css";
import FilterBar from "./components/FilterBar";
import List from "./components/List";
import SkeletonCard from "./components/SkeletonCard";

export default function App() {
  const [coffees, setCoffees] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(
      "https://raw.githubusercontent.com/devchallenges-io/curriculum/refs/heads/main/4-frontend-libaries/challenges/group_1/data/simple-coffee-listing-data.json"
    )
      .then((r) => {
        if (!r.ok) throw new Error("No se pudo cargar la data");
        return r.json();
      })
      .then((data) => {
        // Normalización mínima para que se vea como el mock del reto
        const normalized = data.map((coffee) => {
          if (coffee.name === "Chocolate Coffee") {
            return {
              ...coffee,
              rating: coffee.rating ?? 4.8,
              votes: coffee.votes ?? 12,
            };
          }
          return coffee;
        });
        setCoffees(normalized);
      })
      .catch((e) => setError(e?.message ?? "Error desconocido"))
      .finally(() => setLoading(false));
  }, []);

  const filteredCoffees = useMemo(() => {
    if (filter === "available") return coffees.filter((c) => c.available);
    return coffees;
  }, [coffees, filter]);

  const showEmptyState = !loading && !error && filteredCoffees.length === 0;

  return (
    <div className="app">
      <main className="panel">
        <header className="header">
          <h1 className="title">Our Collection</h1>
          <p className="subtitle">
            Introducing our Coffee Collection, a selection of unique coffees
            from different roast types and origins, expertly roasted in small
            batches and shipped fresh weekly.
          </p>
          <FilterBar filter={filter} onChange={setFilter} />
        </header>

        {error ? <div className="message error">Error: {error}</div> : null}

        {loading ? (
          <section className="grid" aria-label="Loading coffees">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </section>
        ) : showEmptyState ? (
          <div className="message">No hay cafés disponibles en este momento ☕</div>
        ) : (
          <List items={filteredCoffees} />
        )}
      </main>
    </div>
  );
}