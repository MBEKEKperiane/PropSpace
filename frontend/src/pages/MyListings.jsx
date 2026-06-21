import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import PropertyCard from '../components/PropertyCard';
import LoadingState from '../components/LoadingState';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';

export default function MyListings() {
  const [properties, setProperties] = useState([]);
  const [status, setStatus] = useState('loading');

  const load = useCallback(() => {
    setStatus('loading');
    api
      .get('/properties/mine')
      .then((res) => {
        setProperties(res.data.properties);
        setStatus('success');
      })
      .catch(() => setStatus('error'));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-700 text-ink">My Listings</h1>
          <p className="mt-1 text-sm text-ink/50">Properties you've published on PropSpace.</p>
        </div>
        <Link
          to="/properties/new"
          className="whitespace-nowrap bg-signal px-4 py-2 text-sm font-medium text-white hover:bg-signal/90"
        >
          + New listing
        </Link>
      </div>

      {status === 'loading' && <LoadingState label="Loading your listings..." />}
      {status === 'error' && <ErrorState message="Could not load your listings." onRetry={load} />}

      {status === 'success' && properties.length === 0 && (
        <EmptyState
          title="You haven't listed anything yet"
          message="Create your first listing to start reaching renters and buyers."
          action={
            <Link to="/properties/new" className="bg-signal px-4 py-2 text-sm font-medium text-white">
              Create a listing
            </Link>
          }
        />
      )}

      {status === 'success' && properties.length > 0 && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <PropertyCard key={property._id} property={property} />
          ))}
        </div>
      )}
    </div>
  );
}
