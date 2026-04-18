import api from "./api";

export const scrapingService = {
  runScraper: (data: {
    source: "kalibrr" | "indeed" | "all";
    max_jobs: number;
    job_titles?: string[];
  }) => api.post("/scraper/run", data),

  getLogs: (limit: number = 20) => api.get(`/scraper/logs?limit=${limit}`),

  getJobs: (source?: string, limit: number = 50) => {
    const params = new URLSearchParams({ limit: limit.toString() });
    if (source && source !== "all") params.append("source", source);
    return api.get(`/scraper/jobs?${params.toString()}`);
  },

  getStatus: () => api.get("/scraper/status"),

  processJobs: () => api.post("/scraper/process"),

  getInsights: (jobRoleId: string) => api.get(`/scraper/insights/${jobRoleId}`),

  getGeneralInsights: () => api.get("/scraper/insights"),
};
