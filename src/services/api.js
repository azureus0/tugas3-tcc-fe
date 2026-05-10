const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

const notesEndpoint = `${API_BASE_URL.replace(/\/$/, "")}/api/v1/notes`;

async function request(url, options) {
  const response = await fetch(url, options);
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Request gagal");
  }

  return result.data;
}

export function getNotes() {
  return request(notesEndpoint);
}

export function createNote(payload) {
  return request(notesEndpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
}

export function updateNote(id, payload) {
  return request(`${notesEndpoint}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
}

export function deleteNote(id) {
  return request(`${notesEndpoint}/${id}`, {
    method: "DELETE",
  });
}
