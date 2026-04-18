import React, { useState } from "react";
import { Search, Filter, ExternalLink, X } from "lucide-react";
import { JobDetailModal } from "./JobDetailModal"

interface Job {
  id: string;
  source: string;
  job_title: string;
  company: string;
  location: string;
  job_type: string;
  salary_min: number | null;
  salary_max: number | null;
  skills: any;
  url: string;
  scraped_at: string;
}

interface JobsTableProps {
  jobs: Job[];
  loading: boolean;
  onFilterChange: (source: string) => void;
  onRefresh: () => void;
}

export const JobsTable: React.FC<JobsTableProps> = ({
  jobs,
  loading,
  onFilterChange,
  onRefresh,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [source, setSource] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const itemsPerPage = 20;

  const handleFilterSource = (val: string) => {
    setSource(val);
    onFilterChange(val);
    setCurrentPage(1);
  };

  const filteredJobs = jobs.filter((job) => {
    if (searchTerm) {
      const query = searchTerm.toLowerCase();
      const matchesTitle = job.job_title.toLowerCase().includes(query);
      const matchesCompany = job.company.toLowerCase().includes(query);
      if (!matchesTitle && !matchesCompany) return false;
    }
    return true;
  });

  const totalPages = Math.ceil(filteredJobs.length / itemsPerPage);
  const paginatedJobs = filteredJobs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const formatSalary = (min: number | null, max: number | null) => {
    if (!min && !max) return "Tidak dicantumkan";
    const format = (num: number) => {
      if (num >= 1000000) return `Rp ${(num / 1000000).toFixed(1)}jt`;
      return `Rp ${num.toLocaleString("id-ID")}`;
    };
    if (min && max) return `${format(min)} - ${format(max)}`;
    if (min) return `Mulai ${format(min)}`;
    if (max) return `Hingga ${format(max)}`;
    return "Tidak dicantumkan";
  };

  const getSkillsList = (skills: any): string[] => {
    if (!skills) return [];
    if (Array.isArray(skills)) return skills;
    if (typeof skills === "string") {
      try {
        const parsed = JSON.parse(skills.replace(/'/g, '"'));
        if (Array.isArray(parsed)) return parsed;
      } catch (e) {
        // ignore
      }
      return skills.split(",").map((s) => s.trim()).filter(Boolean);
    }
    return [];
  };

  return (
    <div className="bg-white rounded-xl shadow overflow-hidden w-full flex flex-col h-full">
      {/* Header & Filters */}
      <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row items-center gap-4 justify-between">
        <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
          Hasil Scraping Jobs
          <span className="bg-[#ed1e28]/10 text-[#ed1e28] text-xs font-semibold px-2.5 py-0.5 rounded-full">
            {filteredJobs.length}
          </span>
        </h2>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={16} className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Cari posisi atau perusahaan..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-3 py-2 w-full border border-gray-300 rounded-lg text-sm focus:ring-[#ed1e28] focus:border-[#ed1e28] outline-none"
            />
          </div>
          <select
            value={source}
            onChange={(e) => handleFilterSource(e.target.value)}
            className="border border-gray-300 rounded-lg text-sm py-2 px-3 focus:ring-[#ed1e28] outline-none w-32"
          >
            <option value="all">Semua Source</option>
            <option value="kalibrr">Kalibrr</option>
            <option value="indeed">Indeed</option>
          </select>
          <button
            onClick={onRefresh}
            className="p-2 border border-[#ed1e28]/20 text-[#ed1e28] bg-[#ed1e28]/5 rounded-lg hover:bg-[#ed1e28]/10 transition-colors"
            title="Refresh Data"
          >
            <Filter size={18} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="overflow-x-auto flex-1">
        {loading ? (
          <div className="p-8 flex justify-center items-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#ed1e28]"></div>
          </div>
        ) : (
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-500 font-medium">
              <tr>
                <th className="px-6 py-3">Posisi & Perusahaan</th>
                <th className="px-6 py-3">Location & Type</th>
                <th className="px-6 py-3">Salary Range</th>
                <th className="px-6 py-3 w-1/4">Skills</th>
                <th className="px-6 py-3 text-right">Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {paginatedJobs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                    {searchTerm
                      ? "Job tidak ditemukan untuk pencarian ini."
                      : "Belum ada job hasil scraping."}
                  </td>
                </tr>
              ) : (
                paginatedJobs.map((job) => (
                  <tr
                    key={job.id}
                    className="hover:bg-[#ed1e28]/5 transition-colors cursor-pointer"
                    onClick={() => setSelectedJob(job)}
                  >
                    <td className="px-6 py-4">
                      <div className="font-semibold text-gray-900 group-hover:text-[#ed1e28]">
                        {job.job_title}
                      </div>
                      <div className="text-gray-500 mt-1">{job.company}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-gray-700">{job.location}</div>
                      <div className="text-gray-500 mt-0.5 text-xs">
                        {job.job_type}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-700">
                      {formatSalary(job.salary_min, job.salary_max)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1.5">
                        {getSkillsList(job.skills).slice(0, 3).map((skill, idx) => (
                          <span
                            key={idx}
                            className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-xs"
                          >
                            {skill}
                          </span>
                        ))}
                        {getSkillsList(job.skills).length > 3 && (
                          <span className="bg-[#ed1e28]/10 text-[#ed1e28] px-2 py-0.5 rounded text-xs font-medium">
                            +{getSkillsList(job.skills).length - 3}
                          </span>
                        )}
                        {getSkillsList(job.skills).length === 0 && (
                          <span className="text-gray-400 text-xs italic">
                            No skills listed
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-700 capitalize">
                        {job.source}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      {!loading && totalPages > 1 && (
        <div className="p-4 border-t border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div className="text-sm text-gray-500">
            Menampilkan <span className="font-medium">{(currentPage - 1) * itemsPerPage + 1}</span> hingga <span className="font-medium">{Math.min(currentPage * itemsPerPage, filteredJobs.length)}</span> dari <span className="font-medium">{filteredJobs.length}</span> data
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1.5 border border-gray-300 rounded text-sm disabled:opacity-50 hover:bg-gray-50"
            >
              Prev
            </button>
            <span className="px-3 text-sm font-medium text-gray-700">
              {currentPage} / {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1.5 border border-gray-300 rounded text-sm disabled:opacity-50 hover:bg-gray-50"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {selectedJob && (
        <JobDetailModal job={selectedJob} onClose={() => setSelectedJob(null)} />
      )}
    </div>
  );
};
