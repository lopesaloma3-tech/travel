export function Destinations() {
  return (
    <section className="section">
      <h2>Popular Destinations</h2>

      <div className="cards">

        <div className="card">
          <img
            src="https://images.pexels.com/photos/753626/pexels-photo-753626.jpeg"
            alt="Paris"
          />
          <h3>Paris</h3>
          <p>France</p>
        </div>

        <div className="card">
          <img
            src="https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg"
            alt="Maldives"
          />
          <h3>Maldives</h3>
          <p>Tropical Paradise</p>
        </div>

        <div className="card">
          <img
            src="https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg"
            alt="Dubai"
          />
          <h3>Dubai</h3>
          <p>Luxury Destination</p>
        </div>

      </div>
    </section>
  );
}