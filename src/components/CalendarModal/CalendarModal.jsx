import React, { forwardRef } from "react";
import { Modal } from "../Modal/Modal";
import Calendar from "../Calendar";
import "./CalendarModal.css";

export const CalendarModal = forwardRef((props, ref) => {
  const { loadingModal, selectedHouse, setSelectedHouse } = props;

  return (
    <Modal isLoading={loadingModal} ref={ref}>
      <div className="calendar-modal__content">
        <button
          className="button-link"
          onClick={() => {
            ref.current?.close();
            setSelectedHouse(null);
          }}
        >
          Back to list
        </button>
        <h1>Schedule a visit</h1>
        <h3>
          {selectedHouse?.address}, {selectedHouse?.city}
        </h3>
        <div className="calendar-container">
          <Calendar availableTourDays={selectedHouse?.openHouses || []} />
        </div>
      </div>
    </Modal>
  );
});
