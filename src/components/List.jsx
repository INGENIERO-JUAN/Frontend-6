import Card from "./Card";

export default function List({ items }) {
  return (
    <section className="grid">
      {items.map((coffee) => (
        <Card
          key={coffee.id}
          image={coffee.image}
          name={coffee.name}
          price={coffee.price}
          rating={coffee.rating}
          votes={coffee.votes}
          popular={coffee.popular}
          available={coffee.available}
        />
      ))}
    </section>
  );
}