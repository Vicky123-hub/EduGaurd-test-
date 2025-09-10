const API_URL = "http://localhost:8000";

export async function login(email, password) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  return res.json();
}

export async function signup(email, password, role, student_id) {
  const res = await fetch(`${API_URL}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, role, student_id }),
  });
  return res.json();
}

export async function uploadCSV(file, token) {
  const formData = new FormData();
  formData.append("file", file);
  const res = await fetch(`${API_URL}/mentor/upload`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  return res.json();
}

export async function getMentorDashboard(token) {
  const res = await fetch(`${API_URL}/mentor/dashboard`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

export async function getStudentDashboard(student_id, token) {
  const res = await fetch(`${API_URL}/student/dashboard/${student_id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

export async function getStudentCredentials(token) {
  const res = await fetch(`${API_URL}/mentor/credentials`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}
