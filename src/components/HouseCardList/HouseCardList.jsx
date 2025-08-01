import React, { useRef, useState } from "react";
import { HouseCard } from "../HouseCard/HouseCard";
import { Modal } from "../Modal/Modal";
import { getHouseById } from "../../services/houseServiceApi";
import Calendar from "../Calendar";
import { CalendarModal } from "../CalendarModal/CalendarModal";
import { ErrorModal } from "../ErrorModal/ErrorModal";

export const HouseCardList = ({ houses }) => {
  const [loadingModal, setLoadingModal] = useState(false);
  const [selectedHouse, setSelectedHouse] = useState(null);
  const [fetchError, setFetchError] = useState({
    errorMsg: "",
    hasError: false,
  });
  const modalRef = useRef(null);
  const errorModalRef = useRef(null);

  const cardClickHandler = async (id) => {
    setLoadingModal(true);
    modalRef.current?.showModal();
    getHouseById(id)
      .then((house) => {
        setSelectedHouse(house);
      })
      .catch((e) => {
        modalRef.current?.close();
        errorModalRef.current?.showModal();
        setFetchError({
          errorMsg: "There was an error fetching the selected house",
          hasError: true,
        });
      })
      .finally(() => setLoadingModal(false));
  };

  return (
    <>
      <div className="list-container">
        {houses.map((house) => (
          <HouseCard
            key={house.id}
            house={house}
            onClickHandler={() => cardClickHandler(house.id)}
          />
        ))}
      </div>

      <CalendarModal
        loadingModal={loadingModal}
        ref={modalRef}
        selectedHouse={selectedHouse}
        setSelectedHouse={setSelectedHouse}
      />

      <ErrorModal
        // Since we reload the page we don't need to reset the state, but we
        // should if we handle the error differently
        onRetry={() => window.location.reload()}
        message={fetchError.errorMsg}
        ref={errorModalRef}
      />
    </>
  );
};
