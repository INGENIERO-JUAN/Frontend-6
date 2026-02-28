export default function Card({
  image,
  name,
  price,
  rating,
  votes,
  popular,
  available,
}) {
  const hasRating = typeof rating === "number";

  return (
    <article className={`card ${available ? "" : "soldOut"}`}>
      <div className="image-wrap">
        <img className="card-image" src={image} alt={name} loading="lazy" />
        {popular ? <span className="badge">Popular</span> : null}
      </div>

      <div className="row">
        <h3 className="card-title">{name}</h3>
        <span className="price">{price}</span>
      </div>

      <div className="row bottom">
        <div className="rating">
          <span className="star" aria-hidden="true">
            ★
          </span>

          {hasRating ? (
            <>
              <span className="ratingValue">{rating.toFixed(1)}</span>
              <span className="votes">({votes} votes)</span>
            </>
          ) : (
            <span className="noRating">No ratings</span>
          )}
        </div>

        {!available ? <span className="sold-out">Sold out</span> : null}
      </div>
    </article>
  );
}