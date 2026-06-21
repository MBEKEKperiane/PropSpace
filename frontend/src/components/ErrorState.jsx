export default function ErrorState({ message = 'Something went wrong.', onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 border border-danger/30 bg-danger/5 py-16 text-center">
      <p className="font-display text-sm font-600 text-danger">Couldn't load this</p>
      <p className="max-w-sm text-sm text-ink/60">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-1 border border-danger px-4 py-1.5 text-xs font-medium text-danger hover:bg-danger hover:text-white"
        >
          Try again
        </button>
      )}
    </div>
  );
}
