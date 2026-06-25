import { Link } from "react-router-dom";

export function Hero() {
  return (
    <section className="hero">
      <h1>Explore The World 🌍</h1>

      <p>
        Discover breathtaking destinations and unforgettable journeys.
      </p>

      <Link to="/destinations" className="btn">
        Explore Destinations
      </Link>
    </section>
  );
}