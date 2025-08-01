import React, { useState, useEffect } from "react";
import Spinner from "./components/Spinner";
import "./style.css";
import { getFavoriteHouses } from "./services/houseServiceApi";
import { HouseCardList } from "./components/HouseCardList/HouseCardList";
import { ErrorState } from "./components/ErrorState";

/**
 * @typedef House
 *
 * @property {string} address;
 * @property {string} city;
 * @property {string} id;
 * @property {boolean} isFavorited;
 * @property {boolean} isSaved;
 * @property {number} price;
 * @property {string} state;
 * @property {string} zipCode;
 * @property {{date: string, time: string}[] | undefined} openHouses
 */

const App = () => {
  const [loading, setLoading] = useState(true);
  const [listing, setListing] = useState(null);
  const [fetchError, setFetchError] = useState({
    errorMsg: "",
    hasError: false,
  });

  // We could extract this into a hook and do a react-query kind of thing with
  // loading and error states
  useEffect(() => {
    getFavoriteHouses()
      .then((data) => {
        setListing(data);
      })
      .catch(() => {
        setFetchError({
          errorMsg: "There was an unexpected error",
          hasError: true,
        });
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <Spinner />;
  }

  if (fetchError.hasError) {
    return (
      <ErrorState
        message={fetchError.errorMsg}
        // Since we reload the page we don't need to reset the state, but we
        // should if we handle the error differently
        onRetry={() => window.location.reload()}
      />
    );
  }

  return (
    <div className="base-layout">
      <h1>Welcome to your listing</h1>
      {listing ? (
        <HouseCardList houses={listing} />
      ) : (
        <p className="text-md">No houses to show</p>
      )}
    </div>
  );
};

export default App;
