import React, { forwardRef } from "react";
import { Modal } from "../Modal/Modal";

export const ErrorModal = forwardRef((props, ref) => {
  const { message = "Try reloading the page or the card", onRetry } = props;
  return (
    <Modal ref={ref}>
      <div className="error-card">
        <h1>There was an error loading the house</h1>
        <p className="text-md">{message}</p>
        {onRetry && (
          <button className="button-destroy" onClick={onRetry}>
            Retry
          </button>
        )}
      </div>
    </Modal>
  );
});
