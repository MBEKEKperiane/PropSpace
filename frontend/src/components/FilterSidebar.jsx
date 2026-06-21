export default function FilterSidebar({ filters, onChange, onReset }) {
  function update(field, value) {
    onChange({ ...filters, [field]: value });
  }

  return (
    <aside className="h-fit w-full shrink-0 border border-line bg-surface p-5 md:w-64">
      <h2 className="mb-4 font-display text-sm font-600 uppercase tracking-wide text-ink/60">
        Filters
      </h2>

      <div className="space-y-4">
        <div>
          <label className="mb-1 block text-xs font-medium text-ink/60">City</label>
          <input
            type="text"
            value={filters.city || ''}
            onChange={(e) => update('city', e.target.value)}
            placeholder="e.g. Buea"
            className="w-full border border-line bg-paper px-3 py-2 text-sm outline-none focus:border-signal"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-ink/60">Property type</label>
          <select
            value={filters.propertyType || ''}
            onChange={(e) => update('propertyType', e.target.value)}
            className="w-full border border-line bg-paper px-3 py-2 text-sm outline-none focus:border-signal"
          >
            <option value="">Any</option>
            <option value="Apartment">Apartment</option>
            <option value="House">House</option>
            <option value="Studio">Studio</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-ink/60">Purpose</label>
          <select
            value={filters.purpose || ''}
            onChange={(e) => update('purpose', e.target.value)}
            className="w-full border border-line bg-paper px-3 py-2 text-sm outline-none focus:border-signal"
          >
            <option value="">Any</option>
            <option value="Rent">For Rent</option>
            <option value="Sale">For Sale</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-ink/60">Min price</label>
            <input
              type="number"
              min="0"
              value={filters.minPrice || ''}
              onChange={(e) => update('minPrice', e.target.value)}
              className="w-full border border-line bg-paper px-3 py-2 text-sm outline-none focus:border-signal"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-ink/60">Max price</label>
            <input
              type="number"
              min="0"
              value={filters.maxPrice || ''}
              onChange={(e) => update('maxPrice', e.target.value)}
              className="w-full border border-line bg-paper px-3 py-2 text-sm outline-none focus:border-signal"
            />
          </div>
        </div>

        <button
          onClick={onReset}
          className="w-full border border-line py-2 text-xs font-medium text-ink/60 hover:border-danger hover:text-danger"
        >
          Clear filters
        </button>
      </div>
    </aside>
  );
}
