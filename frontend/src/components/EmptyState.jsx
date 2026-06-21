export default function EmptyState({ title = 'Nothing here yet', message, action }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 border border-dashed border-line py-20 text-center">
      <p className="font-display text-base font-600 text-ink">{title}</p>
      {message && <p className="max-w-sm text-sm text-ink/50">{message}</p>}
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}
