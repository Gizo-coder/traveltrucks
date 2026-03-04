import React from "react";

export default function ReviewList({ reviews }) {
  if (!reviews || reviews.length === 0) {
    return <p>No reviews yet.</p>;
  }

  return (
    <div>
      {reviews.map((review, index) => (
        <div
          key={index}
          style={{
            borderTop: "1px solid #eee",
            padding: "12px 0",
          }}
        >
          <strong>{review.reviewer_name}</strong> ⭐ {review.reviewer_rating}
          <p>{review.comment}</p>
        </div>
      ))}
    </div>
  );
}