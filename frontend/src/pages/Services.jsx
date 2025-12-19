function Services() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>Our Services</h1>
      <div style={{ display: "grid", gap: "12px", maxWidth: "900px" }}>
        <div>
          <h3>Property Buying</h3>
          <p>
            We assisst buyers to identify suitable properties, negotiate terms,
            and close deals with confidence.
          </p>
        </div>

        <div>
          <h3>Property Selling</h3>
          <p>
            Our marketing and valuation expertise ensures your property sells
            at the best possible price.
          </p>
        </div>

        <div>
          <h3>Rental Services</h3>
          <p>
            We manage tenant sourcing, lease agreements, and ongoing property
            support for a hassle-free rental experience.
          </p>
        </div>

        <div>
          <h3>Property Consultation</h3>
          <p>
            Receive tailored advice on investments, renovations, and market
            positioning from our expert consultants.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Services;
