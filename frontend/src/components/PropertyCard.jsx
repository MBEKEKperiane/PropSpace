import { Link } from 'react-router-dom';

const STATUS_COLOR = {
  Rent: 'bg-success',
  Sale: 'bg-brass',
};

export default function PropertyCard({ property }) {
  const { _id, title, price, purpose, location, propertyType, images } = property;
  const thumbnail = images?.[0];

  return (
    <Link
      to={`/properties/${_id}`}
      className="bracket-frame group block bg-surface p-4 transition hover:-translate-y-0.5"
    >
      <div className="mb-3 aspect-[4/3] w-full overflow-hidden bg-paper">
        {thumbnail ? (
          <img
            src={thumbnail}
            alt={title}
            className="h-full w-full object-cover transition group-hover:scale-105"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center font-mono text-xs text-ink/30">
            NO IMAGE
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wide text-ink/50">
        <span className={`status-dot ${STATUS_COLOR[purpose] || 'bg-signal'}`} />
        {purpose === 'Sale' ? 'For Sale' : 'For Rent'} · {propertyType}
      </div>

      <h3 className="mt-1 truncate font-display text-base font-600 text-ink">{title}</h3>

      <p className="mt-1 truncate text-sm text-ink/60">
        {location?.city}, {location?.country}
      </p>

      <p className="mt-2 font-mono text-lg font-500 text-signal">
        ${Number(price).toLocaleString()}
        {purpose === 'Rent' && <span className="text-xs text-ink/40"> /mo</span>}
      </p>
    </Link>
  );
}
