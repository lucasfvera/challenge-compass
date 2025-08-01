const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// According to the docs, this should return the list of houses already marked
// as favorite by the user but I think I'm not getting that because the
// isFavorited attribute is false in some cases.
const getSavedListing = async () => {
  try {
    const response = await fetch("/api/saved-listings");
    await delay(1000);
    if (!response.ok) throw new Error("There was an error in the response");
    const data = await response.json();
    return data;
  } catch (e) {
    // TODO: log this error to the proper monitoring system
    console.error(e);
    throw new Error("There was an error fetching the house list");
  }
};

const getFavoriteHouses = async () => {
  try {
    const response = await fetch("/api/saved-listings");
    await delay(1000);
    if (!response.ok) throw new Error("There was an error in the response");
    const data = await response.json();
    const favoriteHouses = data.filter((d) => d.isFavorited);
    return favoriteHouses;
  } catch (e) {
    // TODO: log this error to the proper monitoring system
    console.error(e);
    throw new Error("There was an error fetching the house list");
  }
};

const getHouseById = async (id) => {
  try {
    if (!id) throw new Error("Missing id from the request");
    const response = await fetch(`/api/saved-listings/${id}`);
    await delay(1000);
    if (!response.ok) throw new Error("There was an error in the response");
    const data = await response.json();
    return data;
  } catch (e) {
    // TODO: log this error to the proper monitoring system
    console.error(e);
    throw new Error("There was an error fetching the house");
  }
};

export { getSavedListing, getFavoriteHouses, getHouseById };
