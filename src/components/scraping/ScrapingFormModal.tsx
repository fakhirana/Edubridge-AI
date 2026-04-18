import React, { useState } from "react";
import { X, Play } from "lucide-react";
import { scrapingService } from "@/services/scrapingService";

interface ScrapingFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const ScrapingFormModal: React.FC<ScrapingFormModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [source, setSource] = useState<"all" | "kalibrr" | "indeed">("all");
  const [maxJobs, setMaxJobs] = useState<number>(30);
  const [jobTitles, setJobTitles] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const titlesArray = jobTitles
        .split(",")
        .map((t) => t.trim())
        .filter((t) => t.length > 0);

      const payload = {
        source,
        max_jobs: maxJobs,
        ...(titlesArray.length > 0 && { job_titles: titlesArray }),
      };

      await scrapingService.runScraper(payload);
      alert("Scraping started successfully!"); // Use toast in real app
      onSuccess();
      onClose();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to start scraping");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">
            Mulai Scraping Baru
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          {error && (
            <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div className="space-y-5">
            {/* Source Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sumber Portal Job <span className="text-red-500">*</span>
              </label>
              <select
                value={source}
                onChange={(e) => setSource(e.target.value as any)}
                className="w-full border border-gray-300 rounded-lg shadow-sm py-2 px-3 focus:outline-none focus:ring-2 focus:ring-[#ed1e28] focus:border-[#ed1e28]"
                required
              >
                <option value="all">Semua Sumber</option>
                <option value="kalibrr">Kalibrr</option>
                <option value="indeed">Indeed</option>
              </select>
            </div>

            {/* Max Jobs */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex justify-between">
                <span>Maksimal Job per Sumber <span className="text-red-500">*</span></span>
                <span className="text-[#ed1e28] font-semibold">{maxJobs}</span>
              </label>
              <input
                type="range"
                min="1"
                max="100"
                value={maxJobs}
                onChange={(e) => setMaxJobs(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#ed1e28]"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>1</span>
                <span>100</span>
              </div>
            </div>

            {/* Job Titles */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Job Titles <span className="text-gray-400 font-normal">(Opsional)</span>
              </label>
              <input
                type="text"
                value={jobTitles}
                onChange={(e) => setJobTitles(e.target.value)}
                placeholder="Data Analyst, Software Engineer"
                className="w-full border border-gray-300 rounded-lg shadow-sm py-2 px-3 focus:outline-none focus:ring-2 focus:ring-[#ed1e28] focus:border-[#ed1e28] text-sm"
              />
              <p className="mt-1 text-xs text-gray-500">
                Pisahkan dengan koma. Kosongkan untuk daftar default.
              </p>
            </div>
          </div>

          <div className="mt-8 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 px-4 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-200 transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-2.5 px-4 bg-[#ed1e28] text-white rounded-lg text-sm font-medium hover:bg-[#b6252a] focus:outline-none focus:ring-2 focus:ring-[#ed1e28] focus:ring-offset-2 transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2"
            >
              {loading ? (
                <>
                  <Play size={16} className="animate-spin" />
                  Memproses...
                </>
              ) : (
                <>
                  <Play size={16} />
                  Mulai Scraping
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
