import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCampers, incrementPage } from "../redux/campersSlice";
import Filters from "../components/Filters";
import { toggleFavorite } from "../redux/favoritesSlice";

export default function CatalogPage() {
  const dispatch = useDispatch();
  const { campers, isLoading, page, limit, total } = useSelector((state) => state.campers);
  const { location, form, features } = useSelector((state) => state.filters);
  const { favorites } = useSelector((state) => state.favorites);

  // Fetch campers
  useEffect(() => {
    const params = {
      page,
      limit,
      location: location || undefined,
      form: form || undefined,
      ...features.reduce((acc, f) => ({ ...acc, [f]: true }), {}),
    };
    dispatch(fetchCampers(params));
  }, [dispatch, page, limit, location, form, features]);

  const handleLoadMore = () => dispatch(incrementPage());
  const hasMore = campers.length < total;

  const handleFavorite = (id) => dispatch(toggleFavorite(id));

  return (
    <div style={{ padding: "20px" }}>
      <h2>Catalog</h2>

      {/* Filter Panel */}
      <FilterPanel onReset={() => dispatch({ type: "campers/resetCampers" })} />

      {/* Camper Cards */}
      {campers.map((camper) => (
        <div
          key={camper.id}
          style={{
            border: "1px solid gray",
            margin: "10px 0",
            padding: "10px",
          }}
        >
          <h3>{camper.name}</h3>
          <p>Price: {Number(camper.price).toFixed(2)} €</p>
          <button onClick={() => handleFavorite(camper.id)} style={{ cursor: "pointer" }}>
            {favorites.includes(camper.id) ? "★" : "☆"} Favorite
          </button>
        </div>
      ))}

      {isLoading && <p>Loading...</p>}

      {hasMore && !isLoading && (
        <button onClick={handleLoadMore} style={{ padding: "10px 20px", cursor: "pointer" }}>
          Load More
        </button>
      )}
    </div>
  );
}