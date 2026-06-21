import { useEffect, useState, useCallback } from 'react';
import api from '../api/axios';
import PropertyCard from '../components/PropertyCard';
import FilterSidebar from '../components/FilterSidebar';
import LoadingState from '../components/LoadingState';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';

export default function Feed() {
  const [properties, setProperties] = useState([]);
  const [filters, setFilters] = useState({});
  const [status, setStatus] = useState('loading'); // loading | success | error

  const loadProperties = useCallback(async () => {
    setStatus('loading');
    try {
      const params = Object.fromEntries(
        Object.entries(filters).filter(([, v]) => v !== '' && v !== undefined)
      );
      const res = await api.get('/properties', { params });
      setProperties(res.data.properties);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }, [filters]);

  // Run on mount and whenever filters change (debounced lightly via effect dependency)
  useEffect(() => {
    const timeout = setTimeout(loadProperties, 300);
    return () => clearTimeout(timeout);
  }, [loadProperties]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <div className="mb-8">
        <h1 className="font-display text-2xl font-700 text-ink">Browse properties</h1>
        <p className="mt-1 text-sm text-ink/50">
          Apartments, houses and studios for rent or sale.
        </p>
      </div>

      <div className="flex flex-col gap-6 md:flex-row">
        <FilterSidebar filters={filters} onChange={setFilters} onReset={() => setFilters({})} />

        <div className="flex-1">
          {status === 'loading' && <LoadingState label="Fetching listings..." />}

          {status === 'error' && (
            <ErrorState
              message="We couldn't load listings right now. Check your connection and try again."
              onRetry={loadProperties}
            />
          )}

          {status === 'success' && properties.length === 0 && (
            <EmptyState
              title="No listings match your filters"
              message="Try widening your search, or clear your filters to see everything."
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
      </div>
    </div>
  );
}
