import React from "react";
import { MapPin, Building2, Briefcase, ExternalLink, X } from "lucide-react";

interface JobDetailModalProps {
  job: {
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
  };
  onClose: () => void;
}

export const JobDetailModal: React.FC<JobDetailModalProps> = ({
  job,
  onClose,
}) => {
  const formatSalary = (min: number | null, max: number | null) => {
    if (!min && !max) return "Tidak ada informasi gaji";
    const format = (num: number) => `Rp ${num.toLocaleString("id-ID")}`;
    if (min && max) return `${format(min)} - ${format(max)}`;
    if (min) return `Mulai dari ${format(min)}`;
    if (max) return `Hingga ${format(max)}`;
    return "Tidak ada informasi gaji";
  };

  const jobSkills = (() => {
    if (!job.skills) return [];
    if (Array.isArray(job.skills)) return job.skills;
    if (typeof job.skills === "string") {
      try {
        const parsed = JSON.parse(job.skills.replace(/'/g, '"'));
        if (Array.isArray(parsed)) return parsed;
      } catch (e) {
        // ignore
      }
      return job.skills.split(",").map((s) => s.trim()).filter(Boolean);
    }
    return [];
  })();

  return (
    <div className="fixed inset-0 bg-black/60 z-[60] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute right-6 top-6 text-gray-400 hover:text-gray-600 bg-gray-50 hover:bg-gray-100 p-2 rounded-full transition-colors"
        >
          <X size={20} />
        </button>

        <div className="p-8">
          <div className="mb-8">
            <div className="flex gap-2 items-center mb-3">
              <span className="px-2.5 py-1 bg-[#ed1e28]/10 text-[#ed1e28] text-xs font-semibold rounded uppercase tracking-wider">
                {job.source}
              </span>
              <span className="text-gray-400 text-xs text-sm">
                Scraped on {new Date(job.scraped_at).toLocaleDateString("id-ID")}
              </span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2 leading-tight">
              {job.job_title}
            </h1>
            <p className="text-lg text-[#ed1e28] font-medium">{job.company}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 text-sm">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <MapPin size={18} className="text-gray-400 flex-shrink-0" />
              <span className="text-gray-700 font-medium">{job.location || "Lokasi tidak disebutkan"}</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <Briefcase size={18} className="text-gray-400 flex-shrink-0" />
              <span className="text-gray-700 font-medium">{job.job_type || "Tipe pekerjaan tidak disebutkan"}</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl sm:col-span-2">
              <Building2 size={18} className="text-gray-400 flex-shrink-0" />
              <span className="text-gray-700 font-medium">
                {formatSalary(job.salary_min, job.salary_max)}
              </span>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">
              Persyaratan Skills
            </h3>
            {jobSkills.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {jobSkills.map((skill: string, index: number) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 bg-gray-100 text-gray-800 rounded-lg text-sm font-medium border border-gray-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 italic text-sm">
                Belum ada skill spesifik yang berhasil diekstrak untuk job ini.
              </p>
            )}
          </div>

          <div className="pt-6 border-t border-gray-100 pt-6">
            <a
              href={job.url?.startsWith('http') ? job.url : (job.source.toLowerCase() === 'kalibrr' ? `https://www.kalibrr.com${job.url?.startsWith('/') ? '' : '/'}${job.url}` : `https://id.indeed.com${job.url?.startsWith('/') ? '' : '/'}${job.url}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-full gap-2 py-3 px-4 bg-[#ed1e28] text-white rounded-xl font-medium hover:bg-[#b6252a] transition-colors shadow-sm focus:ring-4 focus:ring-[#ed1e28]/20"
            >
              Lamar di {job.source.toLowerCase() === "kalibrr" ? "Kalibrr" : "Indeed"}
              <ExternalLink size={18} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
