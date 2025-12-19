const BASE = "http://localhost:5000/api";

export const getClients = async () => {
  const res = await fetch(`${BASE}/clients`);
  return res.json();
};

export const getProjects = async () => {
  const res = await fetch(`${BASE}/projects`);
  return res.json();
};

export const addProject = async (project) => {
  const res = await fetch(`${BASE}/projects`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(project),
  });
  return res.json();
};

export const subscribeNewsletter = async (email) => {
  const res = await fetch(`${BASE}/newsletter`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });
  return res.json();
};

export const submitContact = async (form) => {
  const res = await fetch(`${BASE}/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form),
  });
  return res.json();
};
