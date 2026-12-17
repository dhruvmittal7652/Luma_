const API = import.meta.env.VITE_API_URL || "/api";

async function request(path, options = {}) {
  const token = sessionStorage.getItem("luma-token");
  const response = await fetch(`${API}${path}`, { ...options, headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(options.headers || {}) } });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error || "Request failed");
  return body;
}

export const api = {
  login: (email, password) => request("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) }),
  register: (name, email, password) => request("/auth/register", { method: "POST", body: JSON.stringify({ name, email, password }) }),
  courses: () => request("/courses"),
  checkout: (courseId) => request(`/courses/${courseId}/checkout`, { method: "POST" }),
  lesson: (courseId, lessonIndex = 0) => request(`/courses/${courseId}/lessons/${lessonIndex}`),
  attendance: (courseId, lessonIndex = 0) => request("/attendance", { method: "POST", body: JSON.stringify({ courseId, lessonIndex }) }),
  purchases: () => request("/me/purchases"),
  attendanceHistory: () => request("/me/attendance"),
  adminSummary: () => request("/admin/summary"),
  adminUsers: () => request("/admin/users"),
  adminPurchases: () => request("/admin/purchases"),
  adminAttendance: () => request("/admin/attendance"),
  adminCreateCourse: (course) => request("/admin/courses", { method: "POST", body: JSON.stringify(course) }),
};
