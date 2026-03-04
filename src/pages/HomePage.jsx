import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h1>TravelTrucks</h1>
      <p>Find your perfect camper today!</p>

      <Link to="/catalog">
        <button style={{ padding: "10px 20px", cursor: "pointer" }}>
          View Now
        </button>
      </Link>
    </div>
  );
}

export default HomePage;