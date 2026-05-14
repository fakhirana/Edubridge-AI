"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { analysisApi, transcriptApi, jobRoleApi } from "@/services/api";
import { motion, AnimatePresence } from "framer-motion";
import { 
  BarChart2, 
  ChevronRight, 
  TrendingUp, 
  Clock,
  FileText,
  Briefcase,
  AlertCircle,
  Activity,
  Trash2,
  Sparkles,
  FileSearch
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

  const [searchQuery, setSearchQuery] = useState("");

  const filteredHistory = history.filter(session => 
    session.job_role.toLowerCase().includes(searchQuery.toLowerCase())
  );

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

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <div className="max-w-7xl mx-auto h-full flex flex-col relative min-h-screen pb-12">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#ed1e28]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#000000]/5 rounded-full blur-[100px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8 relative z-10"
      >
        <h1 className="text-3xl font-black text-[#000000] tracking-tight">
          Analisis Karir <span className="text-[#ed1e28]">.</span>
        </h1>
        <p className="text-[#959597] font-medium mt-1">
          Pilih transkrip dan target karir untuk melihat gap skill dan roadmap belajarmu
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 flex-1 items-start relative z-10">
        {/* Left Column - Configuration Form */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-5 xl:col-span-4 flex flex-col gap-6"
        >
          <div className="bg-white/80 backdrop-blur-xl rounded-[32px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#959597]/20 border-t-[8px] border-t-[#ed1e28] relative overflow-hidden group">
            <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-[#ed1e28]/5 blur-2xl group-hover:bg-[#ed1e28]/10 transition-colors duration-500"></div>
            
            <div className="flex items-center gap-4 mb-8 relative z-10">
              <div className="w-12 h-12 bg-[#ed1e28]/10 rounded-[16px] flex items-center justify-center border border-[#ed1e28]/20 shadow-sm">
                <Activity size={24} className="text-[#ed1e28]" />
              </div>
              <div>
                <h2 className="text-xl font-black text-[#000000]">Mulai Analisis Baru</h2>
                <p className="text-xs font-bold text-[#959597] uppercase tracking-widest mt-0.5">Konfigurasi</p>
              </div>
            </div>

            <div className="space-y-6 relative z-10">
              <div>
                <label className="block text-sm font-bold text-[#000000] mb-2.5">
                  Transkrip Akademik
                </label>
                <div className="relative group/input">
                  <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                    <FileText size={20} className="text-[#959597] group-focus-within/input:text-[#ed1e28] transition-colors" />
                  </div>
                  <select
                    className="w-full appearance-none bg-white border-2 border-[#959597]/20 text-[#000000] font-bold text-sm rounded-[20px] pl-12 pr-12 py-4 focus:outline-none focus:border-[#ed1e28] focus:ring-4 focus:ring-[#ed1e28]/10 transition-all cursor-pointer shadow-sm hover:border-[#959597]/40"
                    value={selectedTranscript}
                    onChange={(e) => setSelectedTranscript(e.target.value)}
                  >
                    <option value="" disabled>-- Pilih transkrip akademik --</option>
                    {transcripts.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.file_name}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                    <ChevronRight size={20} className="text-[#959597] rotate-90" />
                  </div>
                </div>
                {transcripts.length === 0 && !isFetching && (
                  <motion.p 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="text-xs font-bold text-red-500 mt-2.5 flex items-center gap-1.5"
                  >
                    <AlertCircle size={14} /> Belum ada transkrip. Upload terlebih dahulu.
                  </motion.p>
                )}
              </div>

              <div>
                <div className="flex items-end justify-between mb-3">
                  <label className="block text-sm font-bold text-[#000000]">
                    Target Karir (Job Role)
                  </label>
                  <span className={`text-xs font-bold px-3 py-1.5 rounded-full shadow-sm transition-colors ${
                    selectedJobRole
                      ? "bg-green-50 border border-green-200 text-green-600"
                      : "bg-white border border-[#959597]/20 text-[#959597]"
                  }`}>
                    {selectedJobRole ? "1 Dipilih" : "Belum Dipilih"}
                  </span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                  {jobRoles.map((j: any) => {
                    const isSelected = selectedJobRole === j.id;
                    return (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        key={j.id}
                        onClick={() => setSelectedJobRole(j.id)}
                        className={`flex items-center justify-between px-4 py-4 rounded-[16px] border ${
                          isSelected
                            ? "border-[#ed1e28] bg-[#ed1e28]/5 text-[#ed1e28] shadow-[0_0_15px_rgba(237,30,40,0.15)]"
                            : "border-[#959597]/20 bg-white hover:border-[#ed1e28]/30 hover:bg-[#ed1e28]/5 text-[#55565b] shadow-sm"
                        } text-sm transition-colors text-left group`}
                      >
                        <span className={`font-bold custom-truncate ${isSelected ? "text-[#b6252a]" : ""}`}>{j.title}</span>
                        {isSelected ? (
                          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }}>
                            <div className="w-4 h-4 rounded-full border-[2px] border-[#ed1e28] flex items-center justify-center flex-shrink-0 ml-2">
                              <div className="w-2 h-2 bg-[#ed1e28] rounded-full" />
                            </div>
                          </motion.div>
                        ) : (
                          <div className="w-4 h-4 rounded-full border-[2px] border-[#959597]/30 group-hover:border-[#ed1e28]/40 transition-colors flex-shrink-0 ml-2" />
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>

            <AnimatePresence>
              {error && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-6 flex items-center gap-3 bg-red-50 text-red-600 px-5 py-4 rounded-[16px] text-sm font-bold shadow-sm border border-red-100"
                >
                  <AlertCircle size={18} className="shrink-0" />
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <button
              onClick={handleAnalysis}
              disabled={!selectedTranscript || !selectedJobRole || isLoading}
              className={`w-full mt-8 flex items-center justify-center gap-3 py-5 rounded-[20px] font-black text-lg transition-all duration-300 ${
                !selectedTranscript || !selectedJobRole || isLoading
                  ? "bg-[#f8f9fa] text-[#959597] cursor-not-allowed border border-[#959597]/20"
                  : "bg-[#ed1e28] hover:bg-[#b6252a] text-white shadow-[0_10px_30px_-10px_rgba(237,30,40,0.5)] hover:shadow-[0_15px_40px_-10px_rgba(237,30,40,0.6)] hover:-translate-y-1"
              }`}
            >
              {isLoading ? (
                <>
                  <div className="relative w-6 h-6">
                    <div className="absolute inset-0 border-[3px] border-white/20 rounded-full" />
                    <div className="absolute inset-0 border-[3px] border-white rounded-full border-t-transparent animate-spin" />
                  </div>
                  Menyusun Analisis...
                </>
              ) : (
                <>
                  <Sparkles size={22} className={(!selectedTranscript || !selectedJobRole) ? "opacity-50" : ""} />
                  Mulai Analisis Sekarang
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Right Column - Analysis History */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="lg:col-span-7 xl:col-span-8 flex flex-col h-full"
        >
          <div className="bg-white/80 backdrop-blur-xl rounded-[32px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#959597]/20 min-h-[550px] flex flex-col">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 border-b border-[#959597]/10 pb-5 gap-4">
              <div>
                <h2 className="text-2xl font-black text-[#000000]">Arsip Analisis</h2>
                <p className="text-sm font-medium text-[#959597] mt-1">Jejak perbandingan transkrip dengan berbagai peran</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative group">
                  <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                    <FileSearch size={16} className="text-[#959597] group-focus-within:text-[#ed1e28] transition-colors" />
                  </div>
                  <input
                    type="text"
                    placeholder="Cari posisi..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-11 pr-4 py-2.5 bg-[#f8f9fa] border border-[#959597]/20 rounded-full text-sm font-bold focus:outline-none focus:border-[#ed1e28] focus:ring-2 focus:ring-[#ed1e28]/10 w-full sm:w-56 shadow-inner transition-all"
                  />
                </div>
                <span className="bg-[#000000] text-white font-black text-sm px-4 py-2.5 rounded-full shadow-sm shrink-0">
                  {filteredHistory.length}
                </span>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {isFetching ? (
                <motion.div 
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex-1 flex flex-col items-center justify-center gap-4"
                >
                  <div className="relative w-16 h-16">
                    <div className="absolute inset-0 border-[4px] border-[#ed1e28]/20 rounded-full" />
                    <div className="absolute inset-0 border-[4px] border-[#ed1e28] rounded-full border-t-transparent animate-spin" />
                  </div>
                  <p className="text-[#55565b] font-medium animate-pulse">Memuat arsip analisis...</p>
                </motion.div>
              ) : filteredHistory.length === 0 ? (
                <motion.div 
                  key="empty"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex-1 flex flex-col items-center justify-center text-center py-12"
                >
                  <div className="relative mb-8 group">
                    <div className="absolute inset-0 bg-[#ed1e28]/10 rounded-full blur-2xl group-hover:bg-[#ed1e28]/20 transition-all duration-500 animate-pulse" />
                    <div className="w-28 h-28 bg-gradient-to-br from-white to-[#f8f9fa] border border-[#959597]/20 rounded-[32px] flex items-center justify-center relative shadow-lg rotate-3 group-hover:rotate-6 transition-transform duration-500">
                      <BarChart2 size={48} className="text-[#ed1e28] drop-shadow-sm" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-black text-[#000000] mb-3 tracking-tight">
                    {history.length === 0 ? "Belum Ada Riwayat" : "Tidak Ditemukan"}
                  </h3>
                  <p className="text-[#55565b] font-medium text-lg max-w-md leading-relaxed">
                    {history.length === 0 
                      ? "Mulai rancang arsitektur masa depan Anda dengan memilih transkrip dan target karir di sebelah kiri."
                      : "Pencarianmu tidak menemukan hasil apapun. Coba kata kunci lain."}
                  </p>
                </motion.div>
              ) : (
                <motion.div 
                  key="list"
                  variants={containerVariants}
                  initial="hidden"
                  animate="show"
                  className="space-y-4 overflow-y-auto pr-2 custom-scrollbar"
                >
                  {filteredHistory.map((session) => {
                    const score = session.match_score;
                    let barColor = "bg-[#ed1e28]";
                    let bgGlow = "group-hover:bg-[#ed1e28]/5";
                    
                    if (score >= 80) {
                      barColor = "bg-emerald-500";
                      bgGlow = "group-hover:bg-emerald-50";
                    } else if (score >= 60) {
                      barColor = "bg-amber-500";
                      bgGlow = "group-hover:bg-amber-50";
                    } else if (score >= 40) {
                      barColor = "bg-[#ed1e28]";
                      bgGlow = "group-hover:bg-red-50";
                    }

                    return (
                      <motion.div
                        variants={itemVariants}
                        key={session.session_id}
                        className={`group flex flex-col sm:flex-row sm:items-center justify-between p-5 sm:p-6 rounded-[24px] border border-[#959597]/10 bg-white shadow-sm hover:shadow-[0_15px_30px_-10px_rgba(0,0,0,0.1)] hover:border-[#959597]/30 hover:-translate-y-1 transition-all duration-300 cursor-pointer gap-5 relative overflow-hidden`}
                        onClick={() => router.push(`/analysis/${session.session_id}`)}
                      >
                        <div className={`absolute inset-0 ${bgGlow} transition-colors duration-300 opacity-0 group-hover:opacity-100`} />
                        
                        <div className="flex items-center gap-5 flex-1 relative z-10">
                          <div className="w-14 h-14 bg-white border border-[#959597]/10 shadow-[0_8px_16px_rgba(0,0,0,0.06)] rounded-[16px] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                            <TrendingUp size={24} strokeWidth={2.5} className="text-[#000000]" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-black text-[#000000] text-lg truncate group-hover:text-[#ed1e28] transition-colors">
                              {session.job_role}
                            </p>
                            <div className="flex items-center gap-2 mt-1.5">
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gray-100 text-[#55565b] text-xs font-bold">
                                <Clock size={12} />
                                {new Date(session.created_at).toLocaleDateString("id-ID", {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric"
                                })}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-5 sm:gap-6 w-full sm:w-auto relative z-10">
                          <div className="flex items-center gap-4 flex-1 sm:w-56 justify-end bg-[#f8f9fa] px-4 py-3 rounded-[16px] border border-[#959597]/10">
                            <div className="h-2.5 flex-1 bg-white rounded-full overflow-hidden shadow-inner">
                              <div 
                                className={`h-full rounded-full ${barColor} shadow-sm`} 
                                style={{ width: `${score}%` }}
                              />
                            </div>
                            <span className="text-lg font-black text-[#000000] w-12 text-right tracking-tight">
                              {score}%
                            </span>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <button
                              onClick={(e) => handleDeleteAnalysis(e, session.session_id)}
                              className="w-10 h-10 rounded-[14px] flex items-center justify-center bg-white border border-[#959597]/10 opacity-0 group-hover:opacity-100 hover:bg-[#ed1e28] hover:border-[#ed1e28] hover:text-white transition-all duration-300 text-[#959597] shadow-sm"
                              title="Hapus Riwayat"
                            >
                              <Trash2 size={16} />
                            </button>
                            <div className="w-10 h-10 rounded-[14px] flex items-center justify-center bg-white border border-[#959597]/10 group-hover:bg-[#000000] group-hover:border-[#000000] group-hover:text-white transition-all duration-300 text-[#959597] shadow-sm">
                              <ChevronRight size={20} />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
      
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #e5e7eb;
          border-radius: 20px;
          border: 2px solid white;
        }
        .custom-scrollbar:hover::-webkit-scrollbar-thumb {
          background-color: #d1d5db;
        }
      `}</style>
    </div>
  );
}