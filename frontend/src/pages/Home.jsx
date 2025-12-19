import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ padding: "40px" }}>
      <section style={{ marginBottom: "24px" }}>
        <h1>Welcome to RealEstate</h1>
        <p style={{ maxWidth: "720px" }}>
          We help you find the best properties in prime locations. Whether you
          are buying, selling or renting, our experienced team simplifies the
          process so you can focus on what matters most.
        </p>
        <p>
          <Link to="/projects">Browse Projects</Link> · <Link to="/contact">Get
          in Touch</Link>
        </p>
      </section>

      <section style={{ marginBottom: "24px" }}>
        <h2>Why choose us</h2>
        <div style={{ display: "flex", gap: "16px", marginTop: "12px" }}>
          <div style={{ flex: 1 }}>
            <h3>Expert Agents</h3>
            <p>Our agents have deep local knowledge to guide your decisions.</p>
          </div>
          <div style={{ flex: 1 }}>
            <h3>Verified Listings</h3>
            <p>We verify listings to ensure accurate information and pricing.</p>
          </div>
          <div style={{ flex: 1 }}>
            <h3>Transparent Process</h3>
            <p>Clear fees, honest advice, and fast turnaround.</p>
          </div>
        </div>
      </section>

      <section>
        <h2>Quick Preview</h2>
        <p>Check out our latest projects and client testimonials to learn more.</p>
      </section>
    </div>
  );
}

export default Home;

