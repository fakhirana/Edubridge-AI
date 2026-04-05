import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: { "Content-Type": "application/json" },
});

// Attach token ke setiap request
api.interceptors.request.use((config) => {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 — redirect ke login
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const isLoginRequest = error.config?.url?.includes("/auth/login");
      if (!isLoginRequest && typeof window !== "undefined") {
        localStorage.removeItem("token");
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

// ─── AUTH ─────────────────────────────────────────────────────
export const authApi = {
  register: (data: {
    name: string;
    email: string;
    password: string;
    university?: string;
    major?: string;
    semester?: number;
  }) => api.post("/auth/register", data),

  login: (data: { email: string; password: string }) =>
    api.post("/auth/login", data),

  me: () => api.get("/auth/me"),

  updateProfile: (data: {
    name?: string;
    university?: string;
    major?: string;
    semester?: number;
  }) => api.put("/auth/me", data),

  changePassword: (data: {
    current_password?: string;
    new_password?: string;
  }) => api.put("/auth/me/password", data),
};

// ─── TRANSCRIPT ───────────────────────────────────────────────
export const transcriptApi = {
  upload: (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    return api.post("/transcript/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },

  list: () => api.get("/transcript"),

  detail: (id: string) => api.get(`/transcript/${id}`),

  reparse: (id: string) => api.post(`/transcript/${id}/reparse`),

  delete: (id: string) => api.delete(`/transcript/${id}`),
};

// ─── JOB ROLES ────────────────────────────────────────────────
export const jobRoleApi = {
  list: () => api.get("/job-roles"),
  detail: (id: string) => api.get(`/job-roles/${id}`),
};

// ─── ANALYSIS ─────────────────────────────────────────────────
export const analysisApi = {
  start: (data: { transcript_id: string; job_role_id: string }) =>
    api.post("/analysis/start", data),

  compare: (data: { transcript_id: string; job_role_ids: string[] }) =>
    api.post("/analysis/compare", data),

  history: () => api.get("/analysis/history"),

  roadmap: (sessionId: string) =>
    api.get(`/analysis/${sessionId}/roadmap`),

  delete: (sessionId: string) => api.delete(`/analysis/${sessionId}`),
};

export default api;