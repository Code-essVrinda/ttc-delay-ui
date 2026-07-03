//all backend calls live here. base url from env, else the local dev server.
const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000";

//ask the model how long a delay lasts. returns the range.
export async function predictDelay(incident) {
  const res = await fetch(`${API_BASE}/predict`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(incident),
  });

  if (!res.ok) {
    //backend usually sends a json error, try to read it
    let detail = `Request failed with status ${res.status}`;
    try {
      const err = await res.json();
      if (err.detail) detail = JSON.stringify(err.detail);
    } catch {
      //not json, keep the generic message
    }
    throw new Error(detail);
  }

  return res.json();
}

//live alerts for lines 1/2/4. sample=true gives fake ones.
export async function fetchLiveAlerts({ sample = false } = {}) {
  const res = await fetch(`${API_BASE}/live-alerts${sample ? "?sample=1" : ""}`);
  if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
  return res.json();
}

//is the backend up?
export async function checkHealth() {
  const res = await fetch(`${API_BASE}/health`);
  if (!res.ok) throw new Error("backend not healthy");
  return res.json();
}

export { API_BASE };
