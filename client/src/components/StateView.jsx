import { AlertCircle, Inbox, LoaderCircle, RefreshCw } from "lucide-react";

export function LoadingState({ label = "Բեռնում ենք տվյալները…" }) {
  return (
    <div className="state-card" role="status">
      <LoaderCircle className="spin" size={28} />
      <p>{label}</p>
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="state-card state-error" role="alert">
      <AlertCircle size={28} />
      <h3>Չհաջողվեց բեռնել տվյալները</h3>
      <p>{message}</p>
      {onRetry && (
        <button className="button button-small" type="button" onClick={onRetry}>
          <RefreshCw size={16} /> Փորձել կրկին
        </button>
      )}
    </div>
  );
}

export function EmptyState({ title = "Դեռ տվյալներ չկան", description }) {
  return (
    <div className="state-card">
      <Inbox size={30} />
      <h3>{title}</h3>
      {description && <p>{description}</p>}
    </div>
  );
}
