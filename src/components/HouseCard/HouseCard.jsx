import React from "react";

export const HouseCard = ({ house, onClickHandler }) => {
  return (
    <div className="house-card" onClick={onClickHandler}>
      <div className="house-card__header">
        <p className="text-lg">{house.address}</p>
        <p className="text-sm">
          {house.city}, {house.state} {house.zipCode}
        </p>
      </div>
      <p className="text-md">$ {house.price}</p>
    </div>
  );
};
