import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import LoadingState from '../components/LoadingState';
import ErrorState from '../components/ErrorState';

export default function PropertyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [property, setProperty] = useState(null);
  const [status, setStatus] = useState('loading');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setStatus('loading');

    api
      .get(`/properties/${id}`)
      .then((res) => {
        if (!cancelled) {
          setProperty(res.data.property);
          setStatus('success');
        }
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  async function handleDelete() {
    if (!window.confirm('Delete this listing permanently? This cannot be undone.')) return;
    setDeleting(true);
    try {
      await api.delete(`/properties/${id}`);
      navigate('/my-listings', { replace: true });
    } catch (err) {
      alert(err.response?.data?.message || 'Could not delete this listing.');
    } finally {
      setDeleting(false);
    }
  }

  if (status === 'loading') return <LoadingState label="Loading listing..." />;
  if (status === 'error' || !property) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-16">
        <ErrorState message="This listing could not be found." />
      </div>
    );
  }

  const isOwner = user && property.owner?._id === user._id;

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <div className="aspect-[16/9] w-full overflow-hidden bg-surface">
        {property.images?.[0] ? (
          <img src={property.images[0]} alt={property.title} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center font-mono text-xs text-ink/30">
            NO IMAGE
          </div>
        )}
      </div>

      <div className="mt-6 flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wide text-ink/50">
            <span
              className={`status-dot ${property.purpose === 'Sale' ? 'bg-brass' : 'bg-success'}`}
            />
            {property.purpose === 'Sale' ? 'For Sale' : 'For Rent'} · {property.propertyType}
          </div>
          <h1 className="mt-1 font-display text-2xl font-700 text-ink">{property.title}</h1>
          <p className="mt-1 text-sm text-ink/50">
            {property.location?.city}, {property.location?.country}
          </p>
        </div>
        <p className="whitespace-nowrap font-mono text-2xl font-500 text-signal">
          ${Number(property.price).toLocaleString()}
          {property.purpose === 'Rent' && <span className="text-sm text-ink/40"> /mo</span>}
        </p>
      </div>

      <p className="mt-6 whitespace-pre-line text-sm leading-relaxed text-ink/80">
        {property.description}
      </p>

      <p className="mt-6 text-xs text-ink/40">
        Listed by {property.owner?.profileName || property.owner?.username || 'Unknown'}
      </p>

      {isOwner && (
        <div className="mt-8 flex gap-3 border-t border-line pt-6">
          <Link
            to={`/properties/${property._id}/edit`}
            className="border border-line px-4 py-2 text-sm font-medium text-ink hover:border-signal hover:text-signal"
          >
            Edit listing
          </Link>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="border border-danger px-4 py-2 text-sm font-medium text-danger hover:bg-danger hover:text-white disabled:opacity-50"
          >
            {deleting ? 'Deleting...' : 'Delete listing'}
          </button>
        </div>
      )}
    </div>
  );
}
