"use client";

import { useEffect, useState } from "react";
import { transcriptApi, jobRoleApi, analysisApi } from "@/services/api";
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

  return (
    <div className="max-w-7xl mx-auto h-full flex flex-col">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-[#000000] tracking-tight">
          Bandingkan Karir <span className="text-[#ed1e28]">.</span>
        </h1>
        <p className="text-[#959597] font-medium mt-1">
          Pilih 2 hingga 4 jalur karir untuk dibandingkan matriks kecocokannya dengan transkripmu
        </p>
      </div>

      {!result ? (
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 flex-1 items-start">
          {/* Left Column - Configuration Form */}
          <div className="lg:col-span-6 xl:col-span-5 flex flex-col gap-6">
            <div className="bg-white rounded-[24px] p-7 shadow-sm border border-[#959597]/20 border-t-[6px] border-t-[#ed1e28]">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#ed1e28]/10 rounded-[12px] flex items-center justify-center">
                  <GitCompare size={20} className="text-[#ed1e28]" />
                </div>
                <h2 className="text-xl font-bold text-[#000000]">Konfigurasi Komparasi</h2>
              </div>

              <div className="space-y-6">
                {/* Select Transcript */}
                <div>
                  <label className="block text-sm font-bold text-[#000000] mb-2">
                    Transkrip Acuan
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
                      <option value="" disabled>-- Pilih transkrip acuan --</option>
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

                {/* Job Roles Selector */}
                <div>
                  <div className="flex items-end justify-between mb-2">
                    <label className="block text-sm font-bold text-[#000000]">
                      Jalur Karir Target
                    </label>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                      selectedJobRoles.length >= 2 && selectedJobRoles.length <= 4
                        ? "bg-green-50 text-green-600"
                        : "bg-[#f8f9fa] text-[#959597]"
                    }`}>
                      {selectedJobRoles.length}/4 Dipilih (Min. 2)
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                    {jobRoles.map((j: any) => {
                      const isSelected = selectedJobRoles.includes(j.id);
                      const isDisabled = !isSelected && selectedJobRoles.length >= 4;
                      return (
                        <button
                          key={j.id}
                          onClick={() => !isDisabled && toggleJobRole(j.id)}
                          className={`flex items-center justify-between px-4 py-3.5 rounded-[14px] border ${
                            isSelected
                              ? "border-[#ed1e28] bg-[#ed1e28]/5 text-[#ed1e28] shadow-sm"
                              : isDisabled
                              ? "border-[#959597]/10 bg-[#f8f9fa]/50 text-[#959597]/50 cursor-not-allowed"
                              : "border-[#959597]/20 bg-[#f8f9fa] hover:border-[#ed1e28]/30 hover:bg-[#f8f9fa] text-[#55565b]"
                          } text-sm transition-all text-left group`}
                        >
                          <span className={`font-bold custom-truncate ${isSelected ? "text-[#b6252a]" : ""}`}>{j.title}</span>
                          {isSelected ? (
                            <X size={16} className="text-[#ed1e28] flex-shrink-0" />
                          ) : (
                            <div className={`w-4 h-4 rounded-full border-[2px] transition-colors flex-shrink-0 ml-2 ${
                              isDisabled ? "border-[#959597]/20" : "border-[#959597]/30 group-hover:border-[#ed1e28]/40"
                            }`} />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {error && (
                <div className="mt-6 flex items-center gap-2 bg-red-50 text-red-600 px-4 py-3 rounded-[12px] text-sm font-medium">
                  <AlertCircle size={16} className="shrink-0" />
                  {error}
                </div>
              )}

              <button
                onClick={handleCompare}
                disabled={!selectedTranscript || selectedJobRoles.length < 2 || isLoading}
                className={`w-full mt-8 flex items-center justify-center gap-2 py-4 rounded-[16px] font-bold text-base transition-all ${
                  !selectedTranscript || selectedJobRoles.length < 2 || isLoading
                    ? "bg-[#f8f9fa] text-[#959597] cursor-not-allowed border border-[#959597]/20"
                    : "bg-[#ed1e28] hover:bg-[#b6252a] text-white shadow-md shadow-[#ed1e28]/20"
                }`}
              >
                {isLoading ? (
                  <>
                    <span className="w-5 h-5 border-[3px] border-[#959597]/30 border-t-[#959597] rounded-full animate-spin" />
                    Memproses Perbandingan...
                  </>
                ) : (
                  <>
                    <GitCompare size={20} className={(!selectedTranscript || selectedJobRoles.length < 2) ? "opacity-50" : ""} />
                    Bandingkan Karir Sekarang
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column - Informational Aesthetics */}
          <div className="lg:col-span-6 xl:col-span-7 flex flex-col justify-center h-full min-h-[400px]">
            <div className="bg-gradient-to-br from-[#1e1e24] to-[#2b2b36] rounded-[24px] p-8 lg:p-12 text-white relative overflow-hidden shadow-xl shadow-black/5">
              <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-[#ed1e28]/20 blur-3xl mix-blend-screen"></div>
              <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 rounded-full bg-[#b6252a]/20 blur-2xl mix-blend-screen"></div>
              
              <div className="relative z-10 flex flex-col h-full justify-center">
                <Layers className="w-12 h-12 mb-6 text-[#ed1e28]" />
                <h2 className="text-3xl font-black mb-3 leading-tight tracking-tight">Bingung Pilih<br/>Jalur Spesialisasi?</h2>
                <p className="text-[#959597] font-medium text-base leading-relaxed mb-8 max-w-md">
                  Gunakan fitur komparasi cerdas kami. Pilih hingga 4 jalur karir secara bersamaan dan lihat matriks kecocokan mana yang paling efisien dikejar berdasarkan transkrip yang telah kamu tempuh.
                </p>
                
                <div className="grid grid-cols-2 gap-4 max-w-md">
                  <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-[16px] p-4">
                    <p className="text-2xl font-black text-white mb-1">2-4</p>
                    <p className="text-xs font-bold text-[#959597] uppercase tracking-wider">Peran Sekaligus</p>
                  </div>
                  <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-[16px] p-4">
                    <p className="text-2xl font-black text-[#ed1e28] mb-1">AI</p>
                    <p className="text-xs font-bold text-[#959597] uppercase tracking-wider">Gap Analysis</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-black text-[#000000]">Hasil Perbandingan</h2>
            <button
              onClick={() => setResult(null)}
              className="flex items-center gap-2 bg-[#f8f9fa] hover:bg-[#959597]/10 text-[#55565b] py-2.5 px-5 rounded-[14px] font-bold transition-all border border-[#959597]/20"
            >
              <ArrowLeft size={16} />
              Bandingkan Ulang
            </button>
          </div>

          {/* Narrative Block */}
          {result.narrative && (
            <div className="bg-white rounded-[24px] p-6 lg:p-8 mb-8 border border-[#959597]/20 shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ed1e28]"></div>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-[#ed1e28]/10 rounded-full flex items-center justify-center shrink-0">
                  <Sparkles className="text-[#ed1e28] w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-[#000000] text-lg mb-2">Kesimpulan Eksekutif AI</h3>
                  <p className="text-[#55565b] font-medium leading-relaxed">
                    {result.narrative}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Result Matrix */}
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
            {result.results
              ?.sort((a: any, b: any) => b.match_score - a.match_score)
              .map((r: any, i: number) => {
                const score = r.match_score;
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

                const isBestMatch = i === 0;

                return (
                  <div
                    key={r.job_role.id}
                    className={`bg-white rounded-[24px] p-6 lg:p-8 relative transition-shadow ${
                      isBestMatch
                        ? "border-[2px] border-[#ed1e28] shadow-lg shadow-[#ed1e28]/10"
                        : "border border-[#959597]/20 shadow-sm"
                    }`}
                  >
                    {isBestMatch && (
                      <div className="absolute -top-3.5 left-8 bg-[#ed1e28] text-white text-xs font-black px-4 py-1.5 rounded-full shadow-md flex items-center gap-1.5 tracking-wider uppercase">
                        <TrendingUp size={14} />
                        Paling Cocok
                      </div>
                    )}

                    <div className="flex items-start justify-between mb-8 mt-2">
                      <div className="pr-4">
                        <h3 className={`text-xl font-black mb-1 ${isBestMatch ? "text-[#b6252a]" : "text-[#000000]"}`}>
                          {r.job_role.title}
                        </h3>
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#959597] uppercase tracking-wider">
                          <CheckCircle size={14} />
                          Level Kesiapan: <span className="text-[#000000]">{r.summary?.readiness_level}</span>
                        </div>
                      </div>
                      <div className={`shrink-0 flex flex-col items-center justify-center w-20 h-20 rounded-full border-[3px] ${scoreBadge} ${isBestMatch ? "border-[#ed1e28]" : ""}`}>
                        <span className={`text-2xl font-black ${scoreColor} ${isBestMatch ? "text-[#ed1e28]" : ""}`}>
                          {score}%
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-8">
                      <div className="bg-[#f8f9fa] rounded-[16px] p-4 text-center">
                        <p className="text-3xl font-black text-green-600 mb-1">{r.summary?.total_matched || 0}</p>
                        <p className="text-[10px] font-bold text-[#959597] uppercase tracking-wider">Skill Terpenuhi</p>
                      </div>
                      <div className="bg-[#ed1e28]/5 rounded-[16px] p-4 text-center border border-[#ed1e28]/10">
                        <p className="text-3xl font-black text-[#ed1e28] mb-1">{r.summary?.total_gaps || 0}</p>
                        <p className="text-[10px] font-bold text-[#959597] uppercase tracking-wider">Total Skill Gap</p>
                      </div>
                    </div>

                    {r.skill_gaps?.length > 0 && (
                      <div className="pt-6 border-t border-[#959597]/10">
                        <p className="text-sm font-bold text-[#000000] mb-3 flex items-center gap-2">
                          <Activity size={16} className="text-[#ed1e28]" />
                          Kekurangan Skill (Gap)
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {r.skill_gaps.slice(0, 5).map((g: any) => (
                            <span
                              key={g.skill_name}
                              className="text-xs bg-white border border-[#ed1e28]/30 hover:border-[#ed1e28] text-[#55565b] font-bold px-3 py-1.5 rounded-full transition-colors"
                            >
                              {g.skill_name}
                            </span>
                          ))}
                          {r.skill_gaps.length > 5 && (
                            <span className="text-xs bg-[#f8f9fa] text-[#959597] font-bold px-3 py-1.5 rounded-full">
                              +{r.skill_gaps.length - 5}
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
          </div>
        </div>
      )}
      
      <style jsx global>{`
        .custom-truncate {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 100%;
        }
      `}</style>
    </div>
  );
}