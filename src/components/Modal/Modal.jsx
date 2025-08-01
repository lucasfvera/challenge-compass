import React, { forwardRef, useImperativeHandle, useRef } from "react";
import Spinner from "../Spinner";
import "./Modal.css";

export const Modal = forwardRef(function Modal(props, ref) {
  const { isLoading, children } = props;
  const dialogRef = useRef(null);

  useImperativeHandle(
    ref,
    () => {
      return {
        close() {
          return dialogRef.current?.close();
        },
        showModal() {
          return dialogRef.current?.showModal();
        },
      };
    },
    []
  );

  return (
    <dialog
      className="reset-modal"
      id="calendar-dialog"
      ref={dialogRef}
      onClick={(e) => {
        if (e.target.nodeName === "DIALOG") {
          dialogRef.current?.close();
        }
      }}
    >
      {isLoading ? (
        <div className="basic-modal__content">
          <Spinner />
        </div>
      ) : (
        children
      )}
    </dialog>
  );
});
