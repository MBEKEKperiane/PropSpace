export default function InputField({
  label,
  type = 'text',
  value,
  onChange,
  error,
  textarea = false,
  ...rest
}) {
  const sharedClasses = `w-full border bg-paper px-3 py-2 text-sm outline-none transition ${
    error ? 'border-danger' : 'border-line focus:border-signal'
  }`;

  return (
    <div>
      {label && <label className="mb-1 block text-xs font-medium text-ink/60">{label}</label>}
      {textarea ? (
        <textarea value={value} onChange={onChange} className={sharedClasses} rows={5} {...rest} />
      ) : (
        <input type={type} value={value} onChange={onChange} className={sharedClasses} {...rest} />
      )}
      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  );
}
