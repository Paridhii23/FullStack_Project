import { useEffect, useState } from "react";
import { getProjects } from "../services/api";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getProjects();
        setProjects(data || []);
      } catch (err) {
        console.error("Failed to load projects", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h1>Our Projects</h1>
      <p>Explore a selection of recent work and property listings.</p>

      {loading ? (
        <p>Loading projects...</p>
      ) : projects.length === 0 ? (
        <p>No projects available yet. Check back soon.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: "16px",
            marginTop: "20px",
          }}
        >
          {projects.map((p) => (
            <div
              key={p._id || p.name}
              style={{
                border: "1px solid #e6e6e6",
                padding: "12px",
                borderRadius: "8px",
                background: "white",
              }}
            >
              <div
                style={{
                  height: "120px",
                  background: "#f0f0f0",
                  borderRadius: "6px",
                  marginBottom: "8px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {p.image ? (
                  <img
                    src={p.image}
                    alt={p.name}
                    style={{ maxHeight: "100%", maxWidth: "100%" }}
                  />
                ) : (
                  <span style={{ color: "#888" }}>No image</span>
                )}
              </div>
              <h3 style={{ margin: "6px 0" }}>{p.name}</h3>
              <p style={{ fontSize: "14px", color: "#444" }}>{p.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Projects;




