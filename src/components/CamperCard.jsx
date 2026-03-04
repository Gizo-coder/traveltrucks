import React from "react";
import { Link } from "react-router-dom";

export default function CamperCard({ camper, onFavorite, isFavorite }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "12px",
        padding: "16px",
        marginBottom: "16px",
        display: "flex",
        gap: "16px",
      }}
    >
      <img
        src={camper.gallery?.[0]?.thumb}
        alt={camper.name}
        style={{ width: "180px", borderRadius: "8px" }}
      />

      <div style={{ flex: 1 }}>
        <h3>{camper.name}</h3>
        <p>{camper.location}</p>
        <p>€{Number(camper.price).toFixed(2)}</p>

        <div style={{ marginTop: "10px" }}>
          <Link to={`/catalog/${camper.id}`}>
            <button style={{ marginRight: "10px" }}>
              Show More
            </button>
          </Link>

          <button onClick={() => onFavorite(camper.id)}>
            {isFavorite ? "★" : "☆"}
          </button>
        </div>
      </div>
    </div>
  );
}