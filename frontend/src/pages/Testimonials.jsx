import React from "react";

const sample = [
  {
    name: "Lisa M.",
    role: "Home Buyer",
    text: "Great service and amazing support! Helped me find my dream home.",
  },
  {
    name: "Ahmed R.",
    role: "Investor",
    text: "Highly recommended — professional and responsive.",
  },
  {
    name: "Priya K.",
    role: "Renter",
    text: "Trustworthy team and excellent market knowledge.",
  },
];

export default function Testimonials() {
  return (
    <div style={{ padding: "40px", maxWidth: "980px", margin: "0 auto" }}>
      <h1 style={{ marginBottom: "18px" }}>Happy Clients</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "16px",
        }}
      >
        {sample.map((t, i) => (
          <div
            key={i}
            style={{
              background: "white",
              padding: "16px",
              borderRadius: "8px",
              boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontWeight: 700 }}>{t.name}</div>
                <div style={{ fontSize: "13px", color: "#666" }}>{t.role}</div>
              </div>
              <div style={{ color: "#ffb400" }}>⭐⭐⭐⭐⭐</div>
            </div>

            <p style={{ marginTop: "12px", color: "#333" }}>{t.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

