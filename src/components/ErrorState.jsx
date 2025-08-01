import React from "react";

const ErrorState = ({ message, onRetry }) => {
  return (
    <div className="error-card">
      <h2>Something went wrong</h2>
      <p>{message}</p>
      {onRetry && (
        <button className="button-destroy" onClick={onRetry}>
          Retry
        </button>
      )}
    </div>
  );
};

export { ErrorState };
