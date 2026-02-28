export default function SkeletonCard() {
  return (
    <div className="card skeleton" aria-hidden="true">
      <div className="skeleton-image" />
      <div className="skRow">
        <div className="skeleton-line w70" />
        <div className="skPill" />
      </div>
      <div className="skeleton-line w45" />
    </div>
  );
}