export const ErrorState = ({ message, onRetry }) => (
  <div className="rounded-[2rem] border border-rose-200 bg-rose-50 p-8 text-rose-900">
    <h3 className="text-lg font-black">Something went wrong</h3>
    <p className="mt-2">{message}</p>
    {onRetry && (
      <button onClick={onRetry} className="mt-5 rounded-full bg-rose-600 px-5 py-2 font-bold text-white">
        Try again
      </button>
    )}
  </div>
);
