import React from "react";

export default function LoadMoreButton({ onClick }) {
  return (
    <div style={{ textAlign: "center", margin: "20px 0" }}>
      <button onClick={onClick} style={{ padding: "10px 20px" }}>
        Load More
      </button>
    </div>
  );
}