"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { analysisApi, transcriptApi, jobRoleApi } from "@/services/api";
import { 
  BarChart2, 
  ChevronRight, 
  TrendingUp, 
  Clock,
  FileText,
  Briefcase,
  AlertCircle,
  Activity,
  Trash2
} from "lucide-react";

export default function AnalysisPage() {
  const router = useRouter();
  const [transcripts, setTranscripts] = useState<any[]>([]);
  const [jobRoles, setJobRoles] = useState<any[]>([]);
  const [history, setHistory] = useState<any[]>([]);
  const [selectedTranscript, setSelectedTranscript] = useState("");
  const [selectedJobRole, setSelectedJobRole] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [tRes, jRes, hRes] = await Promise.all([
          transcriptApi.list(),
          jobRoleApi.list(),
          analysisApi.history(),
        ]);
        const tList = tRes.data.data?.transcripts || [];
        setTranscripts(tList.filter((t: any) => t.parse_status === "parsed"));
        setJobRoles(jRes.data.job_roles || []);
        setHistory(hRes.data.sessions || []);
      } catch (err) {
        console.error(err);
      } finally {
        setIsFetching(false);
      }
    };
    fetchData();
  }, []);

  const handleAnalysis = async () => {
    if (!selectedTranscript || !selectedJobRole) return;
    setIsLoading(true);
    setError("");

    try {
      const res = await analysisApi.start({
        transcript_id: selectedTranscript,
        job_role_id: selectedJobRole,
      });
      router.push(`/analysis/${res.data.session_id}`);
    } catch (err: any) {
      setError(err.response?.data?.detail || "Analisis gagal. Silakan coba lagi.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteAnalysis = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (!window.confirm("Hapus permanen riwayat analisis ini?")) return;
    try {
      await analysisApi.delete(id);
      setHistory((prev) => prev.filter((h) => h.session_id !== id));
    } catch (err) {
      console.error(err);
      alert("Terjadi kesalahan saat menghapus sesi analisis.");
    }
  };

  return (
    <div className="max-w-7xl mx-auto h-full flex flex-col">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-[#000000] tracking-tight">
          Analisis Karir <span className="text-[#ed1e28]">.</span>
        </h1>
        <p className="text-[#959597] font-medium mt-1">
          Pilih transkrip dan target karir untuk melihat gap skill dan roadmap belajarmu
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 flex-1 items-start">
        {/* Left Column - Configuration Form */}
        <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-6">
          <div className="bg-white rounded-[24px] p-7 shadow-sm border border-[#959597]/20 border-t-[6px] border-t-[#ed1e28]">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#ed1e28]/10 rounded-[12px] flex items-center justify-center">
                <Activity size={20} className="text-[#ed1e28]" />
              </div>
              <h2 className="text-xl font-bold text-[#000000]">Mulai Analisis Baru</h2>
            </div>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-[#000000] mb-2">
                  Transkrip Akademik
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                    <FileText size={18} className="text-[#959597]" />
                  </div>
                  <select
                    className="w-full appearance-none bg-[#f8f9fa] border border-[#959597]/20 text-[#000000] font-bold text-sm rounded-[16px] pl-12 pr-10 py-4 focus:outline-none focus:border-[#ed1e28] focus:ring-1 focus:ring-[#ed1e28] transition-all cursor-pointer"
                    value={selectedTranscript}
                    onChange={(e) => setSelectedTranscript(e.target.value)}
                  >
                    <option value="" disabled>-- Pilih transkrip yang telah diunggah --</option>
                    {transcripts.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.file_name}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                    <ChevronRight size={18} className="text-[#959597] rotate-90" />
                  </div>
                </div>
                {transcripts.length === 0 && !isFetching && (
                  <p className="text-xs font-medium text-amber-600 mt-2 flex items-center gap-1.5">
                    <AlertCircle size={14} /> Belum ada transkrip. Upload terlebih dahulu.
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-bold text-[#000000] mb-2">
                  Target Karir (Job Role)
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                    <Briefcase size={18} className="text-[#959597]" />
                  </div>
                  <select
                    className="w-full appearance-none bg-[#f8f9fa] border border-[#959597]/20 text-[#000000] font-bold text-sm rounded-[16px] pl-12 pr-10 py-4 focus:outline-none focus:border-[#ed1e28] focus:ring-1 focus:ring-[#ed1e28] transition-all cursor-pointer"
                    value={selectedJobRole}
                    onChange={(e) => setSelectedJobRole(e.target.value)}
                  >
                    <option value="" disabled>-- Pilih bidang karir impianmu --</option>
                    {jobRoles.map((j: any) => (
                      <option key={j.id} value={j.id}>
                        {j.title}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                    <ChevronRight size={18} className="text-[#959597] rotate-90" />
                  </div>
                </div>
              </div>
            </div>

            {error && (
              <div className="mt-5 flex items-center gap-2 bg-red-50 text-red-600 px-4 py-3 rounded-[12px] text-sm font-medium">
                <AlertCircle size={16} className="shrink-0" />
                {error}
              </div>
            )}

            <button
              onClick={handleAnalysis}
              disabled={!selectedTranscript || !selectedJobRole || isLoading}
              className={`w-full mt-6 flex items-center justify-center gap-2 py-4 rounded-[16px] font-bold text-base transition-all ${
                !selectedTranscript || !selectedJobRole || isLoading
                  ? "bg-[#f8f9fa] text-[#959597] cursor-not-allowed border border-[#959597]/20"
                  : "bg-[#ed1e28] hover:bg-[#b6252a] text-white shadow-md shadow-[#ed1e28]/20"
              }`}
            >
              {isLoading ? (
                <>
                  <span className="w-5 h-5 border-[3px] border-[#959597]/30 border-t-[#959597] rounded-full animate-spin" />
                  Menyusun Analisis...
                </>
              ) : (
                <>
                  <BarChart2 size={20} className={(!selectedTranscript || !selectedJobRole) ? "opacity-50" : ""} />
                  Mulai Analisis
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column - Analysis History */}
        <div className="lg:col-span-7 xl:col-span-8 flex flex-col h-full">
          <div className="bg-white rounded-[24px] p-7 shadow-sm border border-[#959597]/20 min-h-[500px] flex flex-col">
            <div className="flex items-center justify-between mb-6 border-b border-[#959597]/10 pb-4">
              <h2 className="text-xl font-bold text-[#000000]">Riwayat Analisis</h2>
              <span className="bg-[#f8f9fa] text-[#55565b] font-bold text-sm px-3 py-1 rounded-full border border-[#959597]/20">
                {history.length} Sesi
              </span>
            </div>

            {isFetching ? (
              <div className="flex-1 flex items-center justify-center">
                <span className="w-8 h-8 border-[3px] border-[#ed1e28]/20 border-t-[#ed1e28] rounded-full animate-spin" />
              </div>
            ) : history.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 bg-[#f8f9fa] rounded-full flex items-center justify-center mb-4">
                  <Clock size={36} className="text-[#959597]" />
                </div>
                <h3 className="text-lg font-bold text-[#000000] mb-2">Belum Ada Riwayat</h3>
                <p className="text-[#959597] font-medium text-sm max-w-sm">
                  Lakukan analisis karir pertamamu dengan melengkapi form di sebelah kiri untuk melihat kecocokan skillmu.
                </p>
              </div>
            ) : (
              <div className="space-y-4 overflow-y-auto pr-2 custom-scrollbar">
                {history.map((session) => {
                  const score = session.match_score;
                  let scoreColor = "text-[#ed1e28]";
                  let scoreBadge = "bg-[#ed1e28]/10 border-[#ed1e28]/20";
                  
                  if (score >= 80) {
                    scoreColor = "text-green-600";
                    scoreBadge = "bg-green-50 border-green-200";
                  } else if (score >= 60) {
                    scoreColor = "text-indigo-600";
                    scoreBadge = "bg-indigo-50 border-indigo-200";
                  } else if (score >= 40) {
                    scoreColor = "text-amber-600";
                    scoreBadge = "bg-amber-50 border-amber-200";
                  }

                  return (
                    <div
                      key={session.session_id}
                      className="group flex flex-col sm:flex-row sm:items-center justify-between p-5 rounded-[16px] border border-[#959597]/20 hover:border-[#ed1e28]/40 hover:bg-[#f8f9fa]/50 transition-all cursor-pointer gap-4"
                      onClick={() => router.push(`/analysis/${session.session_id}`)}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-[#f8f9fa] group-hover:bg-white group-hover:shadow-sm rounded-[12px] border border-[#959597]/10 flex items-center justify-center transition-colors">
                          <TrendingUp size={22} className="text-[#55565b] group-hover:text-[#ed1e28] transition-colors" />
                        </div>
                        <div>
                          <p className="font-bold text-[#000000] text-base group-hover:text-[#ed1e28] transition-colors">
                            {session.job_role}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <Clock size={12} className="text-[#959597]" />
                            <p className="text-xs font-bold text-[#959597]">
                              {new Date(session.created_at).toLocaleDateString("id-ID", {
                                day: "numeric",
                                month: "long",
                                year: "numeric"
                              })}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-3 pl-16 sm:pl-0 border-t border-[#959597]/10 sm:border-t-0 pt-3 sm:pt-0">
                        <div className="text-left sm:text-right mr-3">
                          <p className="text-[10px] font-bold text-[#959597] uppercase tracking-wider mb-0.5">Match Score</p>
                          <div className={`px-2.5 py-0.5 rounded-full border ${scoreBadge} inline-flex items-center`}>
                            <p className={`text-sm font-black ${scoreColor}`}>
                              {score}%
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={(e) => handleDeleteAnalysis(e, session.session_id)}
                          className="w-8 h-8 rounded-full bg-white border border-[#959597]/20 flex items-center justify-center hover:bg-red-50 hover:border-red-200 transition-colors group/del"
                          title="Hapus Riwayat"
                        >
                          <Trash2 size={16} className="text-[#959597] group-hover/del:text-red-500" />
                        </button>
                        <div className="w-8 h-8 rounded-full bg-white border border-[#959597]/20 flex items-center justify-center group-hover:bg-[#ed1e28] group-hover:border-[#ed1e28] transition-colors">
                          <ChevronRight size={16} className="text-[#959597] group-hover:text-white" />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
      
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #e5e7eb;
          border-radius: 20px;
        }
        .custom-scrollbar:hover::-webkit-scrollbar-thumb {
          background-color: #d1d5db;
        }
      `}</style>
    </div>
  );
}