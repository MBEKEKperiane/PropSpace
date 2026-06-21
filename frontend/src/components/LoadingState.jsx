export default function LoadingState({ label = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-24 text-ink/50">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-line border-t-signal" />
      <p className="font-mono text-xs uppercase tracking-wide">{label}</p>
    </div>
  );
}
