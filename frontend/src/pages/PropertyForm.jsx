import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import InputField from '../components/InputField';
import LoadingState from '../components/LoadingState';

const EMPTY_FORM = {
  title: '',
  description: '',
  price: '',
  purpose: 'Rent',
  propertyType: 'Apartment',
  city: '',
  country: '',
  imageUrl: '',
};

export default function PropertyForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    api
      .get(`/properties/${id}`)
      .then((res) => {
        const p = res.data.property;
        setForm({
          title: p.title,
          description: p.description,
          price: String(p.price),
          purpose: p.purpose,
          propertyType: p.propertyType,
          city: p.location?.city || '',
          country: p.location?.country || '',
          imageUrl: p.images?.[0] || '',
        });
      })
      .catch(() => setServerError('Could not load this listing for editing.'))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  function validate() {
    const next = {};
    if (form.title.trim().length < 3) next.title = 'Title must be at least 3 characters';
    if (form.description.trim().length < 10)
      next.description = 'Description must be at least 10 characters';
    if (!form.price || Number(form.price) < 0 || Number.isNaN(Number(form.price)))
      next.price = 'Enter a valid, non-negative price';
    if (!form.city.trim()) next.city = 'City is required';
    if (!form.country.trim()) next.country = 'Country is required';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError('');
    // Prevent submission of incomplete/malformed data before hitting the network
    if (!validate()) return;

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      purpose: form.purpose,
      propertyType: form.propertyType,
      location: { city: form.city.trim(), country: form.country.trim() },
      images: form.imageUrl.trim() ? [form.imageUrl.trim()] : [],
    };

    setSubmitting(true);
    try {
      if (isEdit) {
        const res = await api.put(`/properties/${id}`, payload);
        navigate(`/properties/${res.data.property._id}`, { replace: true });
      } else {
        const res = await api.post('/properties', payload);
        navigate(`/properties/${res.data.property._id}`, { replace: true });
      }
    } catch (err) {
      setServerError(err.response?.data?.message || 'Could not save this listing.');
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <LoadingState label="Loading listing..." />;

  return (
    <div className="mx-auto max-w-xl px-6 py-12">
      <h1 className="font-display text-2xl font-700 text-ink">
        {isEdit ? 'Edit listing' : 'New listing'}
      </h1>
      <p className="mt-1 text-sm text-ink/50">
        {isEdit ? 'Update the details below.' : 'Fill in the details of your property.'}
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <InputField
          label="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          error={errors.title}
        />
        <InputField
          label="Description"
          textarea
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          error={errors.description}
        />

        <div className="grid grid-cols-2 gap-4">
          <InputField
            label="Price (USD)"
            type="number"
            min="0"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            error={errors.price}
          />
          <div>
            <label className="mb-1 block text-xs font-medium text-ink/60">Purpose</label>
            <select
              value={form.purpose}
              onChange={(e) => setForm({ ...form, purpose: e.target.value })}
              className="w-full border border-line bg-paper px-3 py-2 text-sm outline-none focus:border-signal"
            >
              <option value="Rent">For Rent</option>
              <option value="Sale">For Sale</option>
            </select>
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-ink/60">Property type</label>
          <select
            value={form.propertyType}
            onChange={(e) => setForm({ ...form, propertyType: e.target.value })}
            className="w-full border border-line bg-paper px-3 py-2 text-sm outline-none focus:border-signal"
          >
            <option value="Apartment">Apartment</option>
            <option value="House">House</option>
            <option value="Studio">Studio</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <InputField
            label="City"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            error={errors.city}
          />
          <InputField
            label="Country"
            value={form.country}
            onChange={(e) => setForm({ ...form, country: e.target.value })}
            error={errors.country}
          />
        </div>

        <InputField
          label="Image URL (optional)"
          value={form.imageUrl}
          onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
          placeholder="https://..."
        />

        {serverError && <p className="text-sm text-danger">{serverError}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-signal py-2.5 text-sm font-medium text-white hover:bg-signal/90 disabled:opacity-50"
        >
          {submitting ? 'Saving...' : isEdit ? 'Save changes' : 'Publish listing'}
        </button>
      </form>
    </div>
  );
}
