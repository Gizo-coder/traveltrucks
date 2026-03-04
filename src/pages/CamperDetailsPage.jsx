import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Loader from "../components/Loader";
import ReviewList from "../components/ReviewList";
import ReservationForm from "../components/ReservationForm";

export default function CamperDetailsPage() {
  const { id } = useParams();
  const [camper, setCamper] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`https://66b1f8e71ca8ad33d4f5f63e.mockapi.io/campers/${id}`)
      .then((res) => setCamper(res.data))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader />;
  if (!camper) return <p>Not found</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{camper.name}</h2>
      <p>{camper.description}</p>
      <p>€{Number(camper.price).toFixed(2)}</p>

      <h3>Gallery</h3>
      <div style={{ display: "flex", gap: "10px" }}>
        {camper.gallery?.map((img, index) => (
          <img
            key={index}
            src={img.thumb}
            alt="gallery"
            style={{ width: "150px", borderRadius: "8px" }}
          />
        ))}
      </div>

      <h3>Reviews</h3>
      <ReviewList reviews={camper.reviews} />

      <h3>Reservation</h3>
      <ReservationForm />
    </div>
  );
}