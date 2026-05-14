"use client";

import { useEffect, useState } from "react";
import { transcriptApi, jobRoleApi, analysisApi } from "@/services/api";
import { motion, AnimatePresence } from "framer-motion";
import { 
  GitCompare, 
  X, 
  TrendingUp,
  FileText,
  Briefcase,
  AlertCircle,
  Sparkles,
  ArrowLeft,
  CheckCircle,
  Clock,
  Layers,
  ChevronRight,
  Activity
} from "lucide-react";

export default function ComparePage() {
  const [transcripts, setTranscripts] = useState<any[]>([]);
  const [jobRoles, setJobRoles] = useState<any[]>([]);
  const [selectedTranscript, setSelectedTranscript] = useState("");
  const [selectedJobRoles, setSelectedJobRoles] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [tRes, jRes] = await Promise.all([
          transcriptApi.list(),
          jobRoleApi.list(),
        ]);
        setTranscripts(
          (tRes.data.data?.transcripts || []).filter(
            (t: any) => t.parse_status === "parsed"
          )
        );
        setJobRoles(jRes.data.job_roles || []);
      } catch (err) {
        console.error(err);
      } finally {
        setIsFetching(false);
      }
    };
    fetchData();
  }, []);

  const toggleJobRole = (id: string) => {
    setSelectedJobRoles((prev) =>
      prev.includes(id)
        ? prev.filter((j) => j !== id)
        : prev.length < 4
        ? [...prev, id]
        : prev
    );
  };

  const handleCompare = async () => {
    if (!selectedTranscript || selectedJobRoles.length < 2) return;
    setIsLoading(true);
    setError("");
    try {
      const res = await analysisApi.compare({
        transcript_id: selectedTranscript,
        job_role_ids: selectedJobRoles,
      });
      setResult(res.data);
    } catch (err: any) {
      setError(err.response?.data?.detail || "Perbandingan gagal diproses. Coba lagi nanti.");
    } finally {
      setIsLoading(false);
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
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 350, damping: 25 } }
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
          Bandingkan Karir <span className="text-[#ed1e28]">.</span>
        </h1>
        <p className="text-[#959597] font-medium mt-1">
          Pilih 2 hingga 4 jalur karir untuk dibandingkan matriks kecocokannya dengan transkripmu
        </p>
      </motion.div>

      <AnimatePresence mode="wait">
        {!result ? (
          <motion.div 
            key="config"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid lg:grid-cols-12 gap-8 lg:gap-12 flex-1 items-start relative z-10"
          >
            {/* Left Column - Configuration Form */}
            <div className="lg:col-span-6 xl:col-span-5 flex flex-col gap-6">
              <div className="bg-white/80 backdrop-blur-xl rounded-[32px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#959597]/20 border-t-[8px] border-t-[#ed1e28] relative overflow-hidden group">
                <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-[#ed1e28]/5 blur-2xl group-hover:bg-[#ed1e28]/10 transition-colors duration-500"></div>

                <div className="flex items-center gap-4 mb-8 relative z-10">
                  <div className="w-12 h-12 bg-[#ed1e28]/10 rounded-[16px] flex items-center justify-center border border-[#ed1e28]/20 shadow-sm">
                    <GitCompare size={24} className="text-[#ed1e28]" />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-[#000000]">Konfigurasi Komparasi</h2>
                    <p className="text-xs font-bold text-[#959597] uppercase tracking-widest mt-0.5">Analisis Ganda</p>
                  </div>
                </div>

                <div className="space-y-6 relative z-10">
                  {/* Select Transcript */}
                  <div>
                    <label className="block text-sm font-bold text-[#000000] mb-2.5">
                      Transkrip Acuan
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
                        <option value="" disabled>-- Pilih transkrip acuan --</option>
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

                  {/* Job Roles Selector */}
                  <div>
                    <div className="flex items-end justify-between mb-3">
                      <label className="block text-sm font-bold text-[#000000]">
                        Jalur Karir Target
                      </label>
                      <span className={`text-xs font-bold px-3 py-1.5 rounded-full shadow-sm transition-colors ${
                        selectedJobRoles.length >= 2 && selectedJobRoles.length <= 4
                          ? "bg-green-50 border border-green-200 text-green-600"
                          : "bg-white border border-[#959597]/20 text-[#959597]"
                      }`}>
                        {selectedJobRoles.length}/4 Dipilih (Min. 2)
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                      {jobRoles.map((j: any) => {
                        const isSelected = selectedJobRoles.includes(j.id);
                        const isDisabled = !isSelected && selectedJobRoles.length >= 4;
                        return (
                          <motion.button
                            whileHover={!isDisabled ? { scale: 1.02 } : {}}
                            whileTap={!isDisabled ? { scale: 0.98 } : {}}
                            key={j.id}
                            onClick={() => !isDisabled && toggleJobRole(j.id)}
                            className={`flex items-center justify-between px-4 py-4 rounded-[16px] border ${
                              isSelected
                                ? "border-[#ed1e28] bg-[#ed1e28]/5 text-[#ed1e28] shadow-[0_0_15px_rgba(237,30,40,0.15)]"
                                : isDisabled
                                ? "border-[#959597]/10 bg-[#f8f9fa]/50 text-[#959597]/50 cursor-not-allowed"
                                : "border-[#959597]/20 bg-white hover:border-[#ed1e28]/30 hover:bg-[#ed1e28]/5 text-[#55565b] shadow-sm"
                            } text-sm transition-colors text-left group`}
                          >
                            <span className={`font-bold custom-truncate ${isSelected ? "text-[#b6252a]" : ""}`}>{j.title}</span>
                            {isSelected ? (
                              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }}>
                                <X size={16} className="text-[#ed1e28] flex-shrink-0" />
                              </motion.div>
                            ) : (
                              <div className={`w-4 h-4 rounded-full border-[2px] transition-colors flex-shrink-0 ml-2 ${
                                isDisabled ? "border-[#959597]/20" : "border-[#959597]/30 group-hover:border-[#ed1e28]/40"
                              }`} />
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

                <motion.button
                  whileHover={(!selectedTranscript || selectedJobRoles.length < 2 || isLoading) ? {} : { scale: 1.02 }}
                  whileTap={(!selectedTranscript || selectedJobRoles.length < 2 || isLoading) ? {} : { scale: 0.98 }}
                  onClick={handleCompare}
                  disabled={!selectedTranscript || selectedJobRoles.length < 2 || isLoading}
                  className={`w-full mt-8 flex items-center justify-center gap-3 py-5 rounded-[20px] font-black text-lg transition-colors duration-300 ${
                    !selectedTranscript || selectedJobRoles.length < 2 || isLoading
                      ? "bg-[#f8f9fa] text-[#959597] cursor-not-allowed border border-[#959597]/20"
                      : "bg-[#ed1e28] text-white shadow-[0_10px_30px_-10px_rgba(237,30,40,0.5)] hover:bg-[#c2141d]"
                  }`}
                >
                  {isLoading ? (
                    <>
                      <div className="relative w-6 h-6">
                        <div className="absolute inset-0 border-[3px] border-white/20 rounded-full" />
                        <div className="absolute inset-0 border-[3px] border-white rounded-full border-t-transparent animate-spin" />
                      </div>
                      Memproses Perbandingan...
                    </>
                  ) : (
                    <>
                      <GitCompare size={22} className={(!selectedTranscript || selectedJobRoles.length < 2) ? "opacity-50" : ""} />
                      Bandingkan Karir Sekarang
                    </>
                  )}
                </motion.button>
              </div>
            </div>

            {/* Right Column - Informational Aesthetics */}
            <div className="lg:col-span-6 xl:col-span-7 flex flex-col min-h-[400px]">
              <div className="bg-gradient-to-br from-[#0a0a0a] to-[#1a1a1a] rounded-[40px] p-10 lg:p-14 text-white relative overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.2)]">
                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 rounded-full bg-[#ed1e28] blur-[100px] opacity-20 mix-blend-screen animate-pulse"></div>
                <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 rounded-full bg-[#ff4b55] blur-[80px] opacity-10 mix-blend-screen"></div>
                
                <div className="relative z-10 flex flex-col h-full justify-center">
                  <motion.div 
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="w-16 h-16 bg-white/10 rounded-[20px] flex items-center justify-center mb-8 border border-white/10 backdrop-blur-md"
                  >
                    <Layers className="w-8 h-8 text-[#ff4b55]" />
                  </motion.div>
                  <h2 className="text-4xl lg:text-5xl font-black mb-4 leading-[1.1] tracking-tight">
                    Bingung Pilih<br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ed1e28] to-[#ff858d]">Jalur Spesialisasi?</span>
                  </h2>
                  <p className="text-gray-400 font-medium text-lg leading-relaxed mb-10 max-w-lg">
                    Gunakan fitur komparasi cerdas kami. Pilih hingga 4 jalur karir secara bersamaan dan lihat matriks kecocokan mana yang paling efisien dikejar berdasarkan transkrip yang telah kamu tempuh.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-5 max-w-md">
                    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-[24px] p-6 hover:bg-white/10 transition-colors">
                      <p className="text-4xl font-black text-white mb-2">2-4</p>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Peran Sekaligus</p>
                    </div>
                    <div className="bg-white/5 backdrop-blur-md border border-[#ed1e28]/20 rounded-[24px] p-6 hover:bg-[#ed1e28]/10 transition-colors">
                      <p className="text-4xl font-black text-[#ff4b55] mb-2">AI</p>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Gap Analysis</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="results"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="pb-10 relative z-10"
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-black text-[#000000] tracking-tight">Hasil Perbandingan</h2>
              <button
                onClick={() => setResult(null)}
                className="flex items-center gap-2 bg-white hover:bg-gray-50 text-[#000000] py-3 px-6 rounded-[20px] font-bold transition-all border border-[#959597]/20 shadow-sm"
              >
                <ArrowLeft size={18} />
                Bandingkan Ulang
              </button>
            </div>

            {/* Narrative Block */}
            {result.narrative && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-r from-red-50 to-white rounded-[32px] p-8 mb-10 border border-red-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden"
              >
                <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-b from-[#ed1e28] to-[#ff4b55]"></div>
                <div className="flex flex-col sm:flex-row gap-6 items-start">
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm border border-red-100">
                    <Sparkles className="text-[#ed1e28] w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-black text-[#000000] text-xl mb-3">Kesimpulan Eksekutif AI</h3>
                    <p className="text-[#55565b] font-medium leading-relaxed text-lg">
                      {result.narrative}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Result Matrix */}
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="grid md:grid-cols-2 lg:grid-cols-2 gap-6 lg:gap-8"
            >
              {result.results
                ?.sort((a: any, b: any) => b.match_score - a.match_score)
                .map((r: any, i: number) => {
                  const score = r.match_score;
                  let scoreColor = "text-[#ed1e28]";
                  let scoreBadge = "bg-[#ed1e28]/5 border-[#ed1e28]/20";
                  
                  if (score >= 80) {
                    scoreColor = "text-emerald-600";
                    scoreBadge = "bg-emerald-50 border-emerald-200";
                  } else if (score >= 60) {
                    scoreColor = "text-amber-600";
                    scoreBadge = "bg-amber-50 border-amber-200";
                  } else if (score >= 40) {
                    scoreColor = "text-[#ed1e28]";
                    scoreBadge = "bg-red-50 border-red-200";
                  }

                  const isBestMatch = i === 0;

                  return (
                    <motion.div
                      variants={itemVariants}
                      key={r.job_role.id}
                      className={`bg-white/80 backdrop-blur-xl rounded-[32px] p-8 lg:p-10 relative transition-all duration-300 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-2 ${
                        isBestMatch
                          ? "border-[3px] border-[#ed1e28] shadow-[0_0_30px_rgba(237,30,40,0.15)]"
                          : "border border-[#959597]/20 shadow-sm"
                      }`}
                    >
                      {isBestMatch && (
                        <div className="absolute -top-4 left-10 bg-gradient-to-r from-[#ed1e28] to-[#ff4b55] text-white text-xs font-black px-5 py-2 rounded-full shadow-lg flex items-center gap-2 tracking-widest uppercase">
                          <TrendingUp size={16} />
                          Paling Cocok
                        </div>
                      )}

                      <div className="flex items-start justify-between mb-10 mt-2">
                        <div className="pr-4">
                          <h3 className={`text-3xl font-black mb-3 tracking-tight ${isBestMatch ? "text-[#b6252a]" : "text-[#000000]"}`}>
                            {r.job_role.title}
                          </h3>
                          <div className="flex items-center gap-2 text-sm font-bold text-[#959597] uppercase tracking-wider bg-[#f8f9fa] inline-flex px-3 py-1.5 rounded-lg border border-[#959597]/10">
                            <CheckCircle size={16} className={isBestMatch ? "text-[#ed1e28]" : "text-[#959597]"} />
                            Level Kesiapan: <span className="text-[#000000] ml-1">{r.summary?.readiness_level}</span>
                          </div>
                        </div>
                        <div className={`shrink-0 flex flex-col items-center justify-center w-24 h-24 rounded-full border-[4px] ${scoreBadge} ${isBestMatch ? "border-[#ed1e28]/30 bg-[#ed1e28]/5" : ""} shadow-inner`}>
                          <span className={`text-3xl font-black ${scoreColor} ${isBestMatch ? "text-[#ed1e28]" : ""}`}>
                            {score}%
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-5 mb-10">
                        <div className="bg-white border border-[#959597]/20 shadow-sm rounded-[24px] p-6 text-center hover:border-emerald-200 hover:bg-emerald-50 transition-colors">
                          <p className="text-4xl font-black text-emerald-600 mb-2">{r.summary?.total_matched || 0}</p>
                          <p className="text-xs font-bold text-[#959597] uppercase tracking-widest">Skill Terpenuhi</p>
                        </div>
                        <div className="bg-[#ed1e28]/5 border border-[#ed1e28]/20 shadow-sm rounded-[24px] p-6 text-center hover:bg-[#ed1e28]/10 transition-colors">
                          <p className="text-4xl font-black text-[#ed1e28] mb-2">{r.summary?.total_gaps || 0}</p>
                          <p className="text-xs font-bold text-[#ed1e28] uppercase tracking-widest">Total Skill Gap</p>
                        </div>
                      </div>

                      {r.skill_gaps?.length > 0 && (
                        <div className="pt-8 border-t border-[#959597]/10">
                          <p className="text-sm font-black text-[#000000] mb-4 flex items-center gap-2 uppercase tracking-widest">
                            <Activity size={18} className="text-[#ed1e28]" />
                            Kekurangan Skill (Gap)
                          </p>
                          <div className="flex flex-wrap gap-2.5">
                            {r.skill_gaps.slice(0, 5).map((g: any) => (
                              <span
                                key={g.skill_name}
                                className="text-sm bg-white border border-[#959597]/20 shadow-sm hover:border-[#ed1e28] hover:text-[#ed1e28] text-[#55565b] font-bold px-4 py-2 rounded-full transition-colors cursor-default"
                              >
                                {g.skill_name}
                              </span>
                            ))}
                            {r.skill_gaps.length > 5 && (
                              <span className="text-sm bg-gray-100 text-[#55565b] font-black px-4 py-2 rounded-full shadow-inner border border-gray-200">
                                +{r.skill_gaps.length - 5}
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <style jsx global>{`
        .custom-truncate {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 100%;
        }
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