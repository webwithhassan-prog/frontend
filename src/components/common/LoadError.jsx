import Button from "./Button";

// Shown when a page's data couldn't be loaded. Without it a failed request
// looked the same as an empty list — "No packages are available" to a
// visitor, a locked dashboard to a client who had paid.
const LoadError = ({ what, onRetry, className = "" }) => (
  <div role="alert" className={`text-center py-10 px-4 ${className}`}>
    <p className="font-semibold text-brand-blue">Couldn't load {what}</p>
    <p className="text-brand-blue/70 text-sm mt-1 mb-5">
      This is usually temporary — please try again in a moment.
    </p>
    <Button size="sm" onClick={onRetry}>
      Try again
    </Button>
  </div>
);

export default LoadError;
