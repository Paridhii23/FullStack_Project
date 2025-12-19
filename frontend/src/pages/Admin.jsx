import { useEffect, useState } from "react";
import { getProjects, addProject } from "../services/api";

function Admin() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [projects, setProjects] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const loadProjects = async () => {
    try {
      const data = await getProjects();
      setProjects(data || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load projects");
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleAddProject = async () => {
    if (!name.trim() || !description.trim()) {
      setError("Please provide both name and description.");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      await addProject({ name, description, image: "dummy.jpg" });
      setName("");
      setDescription("");
      await loadProjects();
      alert("Project added successfully");
    } catch (err) {
      console.error(err);
      setError("Failed to add project");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Admin Panel</h1>

      <section style={{ marginTop: "12px", marginBottom: "18px" }}>
        <h2>Add Project</h2>

        <div style={{ maxWidth: "640px" }}>
          {error && (
            <div style={{ color: "#b00020", marginBottom: "8px" }}>{error}</div>
          )}

          <input
            placeholder="Project Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ width: "100%", padding: "8px", marginBottom: "8px" }}
          />

          <textarea
            placeholder="Project Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{ width: "100%", padding: "8px", minHeight: "80px" }}
          />

          <div style={{ marginTop: "8px" }}>
            <button onClick={handleAddProject} disabled={isSubmitting}>
              {isSubmitting ? "Adding..." : "Add Project"}
            </button>
          </div>
        </div>
      </section>

      <section>
        <h2>Existing Projects</h2>
        {projects.length === 0 ? (
          <p>No projects yet.</p>
        ) : (
          <ul>
            {projects.map((p) => (
              <li key={p._id || p.name}>
                <strong>{p.name}</strong> — {p.description}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default Admin;

