const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

export async function fetchTemplateList() {
  const res = await fetch(`${API_BASE_URL}/templates`);
  if (!res.ok) throw new Error("Failed to load templates");
  const data = await res.json();
  return data.templates;
}

export async function fetchTemplateResult(name) {
  const res = await fetch(`${API_BASE_URL}/templates/${name}`);
  if (!res.ok) throw new Error(`Failed to run template: ${name}`);
  return res.json();
}

export async function runSimulation(config) {
  const res = await fetch(`${API_BASE_URL}/simulate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(config),
  });
  if (!res.ok) throw new Error("Simulation failed");
  return res.json();
}
