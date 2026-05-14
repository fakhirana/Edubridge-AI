"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { analysisApi } from "@/services/api";
import { motion, AnimatePresence } from "framer-motion";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
  Tooltip, Cell,
} from "recharts";
import {
  ArrowLeft, ExternalLink, Target, Sparkles, Clock, BookOpen, Activity, Map
} from "lucide-react";
import { MarketInsightsCard } from "@/components/analysis/MarketInsightsCard";
import { SkillGapItem } from "@/components/analysis/SkillGapItem";

export default function AnalysisDetailPage() {
  const { sessionId } = useParams();
  const router = useRouter();
  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await analysisApi.roadmap(sessionId as string);
        // Handle both response shapes: res.data atau res.data.data
        setData(res.data.data ?? res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetch();
  }, [sessionId]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[500px] relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#ed1e28]/5 rounded-full blur-3xl animate-pulse" />
        <div className="flex flex-col items-center gap-5 relative z-10">
          <div className="relative w-16 h-16">
            <div className="absolute inset-0 border-[4px] border-[#ed1e28]/20 rounded-full" />
            <div className="absolute inset-0 border-[4px] border-[#ed1e28] rounded-full border-t-transparent animate-spin" />
          </div>
          <p className="font-black text-[#000000] text-lg animate-pulse">Menyusun Hasil Analisis...</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-24 bg-white/80 backdrop-blur-xl rounded-[32px] border border-[#959597]/20 shadow-[0_8px_30px_rgb(0,0,0,0.04)] mt-8 relative overflow-hidden group">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-[#ed1e28]/5 blur-3xl group-hover:bg-[#ed1e28]/10 transition-colors duration-500" />
        
        <div className="relative mb-8 group-hover:-translate-y-2 transition-transform duration-500">
          <div className="absolute inset-0 bg-[#ed1e28]/10 rounded-full blur-xl animate-pulse" />
          <div className="w-24 h-24 bg-gradient-to-br from-white to-[#f8f9fa] border border-[#959597]/20 rounded-full flex items-center justify-center relative shadow-lg">
            <Sparkles size={40} className="text-[#ed1e28] drop-shadow-sm" />
          </div>
        </div>
        
        <p className="text-2xl font-black text-[#000000] mb-3 tracking-tight">Data Analisis Tidak Ditemukan</p>
        <p className="text-[#55565b] font-medium text-base mb-8 max-w-md leading-relaxed">
          Sesi analisis yang kamu cari mungkin sudah dihapus atau tidak pernah ada dalam sistem.
        </p>
        
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 bg-[#ed1e28] hover:bg-[#b6252a] text-white px-8 py-4 rounded-[20px] font-black transition-all shadow-[0_10px_30px_-10px_rgba(237,30,40,0.5)] hover:shadow-[0_15px_40px_-10px_rgba(237,30,40,0.6)] hover:-translate-y-1 relative z-10"
        >
          <ArrowLeft size={18} />
          Kembali ke Dashboard
        </button>
      </div>
    );
  }

  const { roadmap, match_score, job_role, skill_gaps = [], market_insights } = data;

  // ── Score color ──────────────────────────────────────────────
  let scoreColor = "#ed1e28";
  if (match_score >= 80)      scoreColor = "#10b981"; // emerald-500
  else if (match_score >= 60) scoreColor = "#f59e0b"; // amber-500
  else if (match_score >= 40) scoreColor = "#ef4444"; // red-500

  // ── Priority config ──────────────────────────────────────────
  const priorityColor: Record<string, string> = {
    high:   "#ed1e28",
    medium: "#f59e0b",
    low:    "#959597",
  };

  // ── FIX: pakai skill_gaps dari DB, bukan roadmap.recommendations ──
  // skill_gaps sudah terurut high → medium → low dari backend
  const gapChartData = (skill_gaps as any[])
    .slice(0, 8)
    .map((gap: any) => ({
      name:     gap.skill_name.length > 15
                  ? gap.skill_name.slice(0, 15) + "…"
                  : gap.skill_name,
      fullName: gap.skill_name,
      value:    gap.priority === "high" ? 3
                : gap.priority === "medium" ? 2
                : 1,
      priority: gap.priority,   // ← dari DB, selalu akurat
      gap_type: gap.gap_type,
    }));

  // ── Custom tooltip ───────────────────────────────────────────
  const CustomTooltip = ({ active, payload }: any) => {
    if (!active || !payload?.length) return null;
    const d = payload[0].payload;
    const priorityLabel: Record<string, string> = {
      high:   "Prioritas Tinggi",
      medium: "Prioritas Sedang",
      low:    "Prioritas Rendah",
    };
    return (
      <div className="bg-white/90 backdrop-blur-md p-4 border border-[#959597]/20 shadow-xl rounded-[16px]">
        <p className="font-black text-[#000000] text-sm mb-2">{d.fullName}</p>
        <div className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded-full shadow-inner"
            style={{ backgroundColor: priorityColor[d.priority] }}
          />
          <p className="text-xs font-bold text-[#55565b] uppercase tracking-wider">
            {priorityLabel[d.priority] ?? d.priority}
          </p>
        </div>
        {d.gap_type === "weak" && (
          <p className="text-xs font-bold text-amber-600 mt-2 bg-amber-50 px-2 py-1 rounded-md inline-block">Perlu ditingkatkan</p>
        )}
      </div>
    );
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
    <div className="max-w-7xl mx-auto h-full flex flex-col pb-12 relative min-h-screen">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#ed1e28]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#000000]/5 rounded-full blur-[100px] pointer-events-none" />

      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => router.back()}
        className="flex items-center gap-2 text-sm font-bold text-[#55565b] hover:text-[#ed1e28] transition-colors mb-6 w-max relative z-10 group bg-white/50 px-4 py-2 rounded-full border border-[#959597]/10 hover:bg-white"
      >
        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        Kembali ke Analisis
      </motion.button>

      {/* Hero Header Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-[#0a0a0a] to-[#1a1a1a] rounded-[32px] p-8 lg:p-12 text-white relative overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.2)] mb-8 z-10"
      >
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-[#ed1e28] blur-[120px] opacity-20 mix-blend-screen pointer-events-none animate-pulse" />
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-72 h-72 rounded-full bg-[#ff4b55] blur-[100px] opacity-10 mix-blend-screen pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start justify-between gap-10">
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full text-xs font-black text-white uppercase tracking-widest mb-6">
              <Target size={14} className="text-[#ff4b55]" />
              Target Profesional
            </div>
            <h1 className="text-4xl lg:text-5xl font-black mb-5 tracking-tight leading-[1.1]">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                {job_role?.title}
              </span>
            </h1>
            <p className="text-gray-400 font-medium text-lg leading-relaxed max-w-2xl">
              {roadmap?.summary}
            </p>
          </div>

          <div className="shrink-0 flex flex-col items-center">
            <div className="relative group">
              <div
                className="absolute inset-[-15px] rounded-full blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"
                style={{ backgroundColor: scoreColor }}
              />
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 }}
                className="w-40 h-40 rounded-full border-[8px] bg-[#0a0a0a] flex items-center justify-center relative z-10 shadow-2xl"
                style={{ borderColor: scoreColor }}
              >
                <div className="text-center">
                  <p className="text-5xl font-black tracking-tighter" style={{ color: scoreColor }}>
                    {match_score}%
                  </p>
                  <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mt-1">
                    Kecocokan
                  </p>
                </div>
              </motion.div>
            </div>
            <div className="mt-6 bg-white/5 backdrop-blur-md border border-white/10 px-5 py-3 rounded-[20px] flex items-center gap-3">
              <Clock size={18} className="text-[#ff4b55]" />
              <p className="text-sm font-black text-white tracking-wide">
                ~{roadmap?.estimated_weeks} Minggu Belajar
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8 relative z-10"
      >
        <MarketInsightsCard insights={market_insights || {}} />
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid lg:grid-cols-12 gap-8 items-start relative z-10"
      >

        {/* Left Column — Priority Chart & Gaps */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <motion.div variants={itemVariants}>
            {gapChartData.length > 0 ? (
              <div className="bg-white/80 backdrop-blur-xl rounded-[32px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#959597]/20 border-t-[8px] border-t-amber-500 relative overflow-hidden">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-amber-50 rounded-[16px] flex items-center justify-center border border-amber-100 shadow-sm">
                    <Activity size={24} className="text-amber-500" />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-[#000000]">
                      Prioritas Skill Gap
                    </h2>
                    <p className="text-xs font-bold text-[#959597] uppercase tracking-widest mt-1">
                      {skill_gaps.length} skill perlu dipelajari
                    </p>
                  </div>
                </div>

                <div className="h-72 w-full -ml-4 pr-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={gapChartData}
                      layout="vertical"
                      margin={{ top: 0, right: 8, left: 10, bottom: 0 }}
                    >
                      <XAxis type="number" domain={[0, 3]} hide />
                      <YAxis
                        dataKey="name"
                        type="category"
                        width={110}
                        tick={{ fill: "#55565b", fontSize: 12, fontWeight: 800 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip content={<CustomTooltip />} cursor={{ fill: "#f8f9fa", radius: 8 }} />
                      <Bar dataKey="value" radius={[0, 8, 8, 0]} barSize={24}>
                        {gapChartData.map((entry: any, index: number) => (
                          <Cell
                            key={index}
                            fill={priorityColor[entry.priority] ?? "#959597"}
                            className="hover:opacity-80 transition-opacity cursor-pointer"
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Legend */}
                <div className="flex flex-wrap gap-4 mt-8 pt-6 border-t border-[#959597]/10">
                  {Object.entries(priorityColor).map(([key, color]) => {
                    const count = (skill_gaps as any[]).filter(
                      (g: any) => g.priority === key
                    ).length;
                    if (count === 0) return null;
                    return (
                      <div key={key} className="flex items-center gap-2.5 bg-[#f8f9fa] px-3 py-1.5 rounded-lg border border-[#959597]/10">
                        <div
                          className="w-3 h-3 rounded-full shadow-inner"
                          style={{ backgroundColor: color }}
                        />
                        <span className="text-[11px] font-black text-[#55565b] uppercase tracking-wider">
                          Prioritas {key === "high" ? "Tinggi" : key === "medium" ? "Sedang" : "Rendah"}
                          <span className="text-[#959597] font-bold ml-1.5">({count})</span>
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="bg-white/80 backdrop-blur-xl rounded-[32px] p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#959597]/20 flex flex-col items-center justify-center text-center h-[400px] relative overflow-hidden group">
                <div className="absolute inset-0 bg-emerald-500/5 blur-3xl rounded-full" />
                <div className="relative mb-6 group-hover:-translate-y-2 transition-transform duration-500">
                  <div className="w-24 h-24 bg-gradient-to-br from-emerald-50 to-white border border-emerald-100 rounded-full flex items-center justify-center relative shadow-lg">
                    <Sparkles size={40} className="text-emerald-500 drop-shadow-sm" />
                  </div>
                </div>
                <p className="text-2xl font-black text-[#000000] mb-2 tracking-tight">Tidak Ada Gap!</p>
                <p className="text-[#55565b] font-medium text-base">
                  Transkripmu sudah sangat mumpuni untuk mengejar karir ini.
                </p>
              </div>
            )}
          </motion.div>

          {/* Skill Gaps Detail */}
          {skill_gaps && skill_gaps.length > 0 && (
            <motion.div variants={itemVariants} className="bg-white/80 backdrop-blur-xl rounded-[32px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#959597]/20 border-t-[8px] border-t-[#ed1e28]">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#959597]/10">
                <h3 className="text-xl font-black text-[#000000]">Detail Rekomendasi</h3>
              </div>
              <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                {skill_gaps.map((skill: any, idx: number) => (
                  <SkillGapItem key={idx} skill={skill} />
                ))}
              </div>
            </motion.div>
          )}
        </div>

        {/* Right Column — Roadmap */}
        <motion.div variants={itemVariants} className="lg:col-span-7 flex flex-col h-full">
          <div className="bg-white/80 backdrop-blur-xl rounded-[32px] p-8 lg:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#959597]/20 border-t-[8px] border-t-[#000000] h-full relative overflow-hidden group">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 rounded-full bg-black/5 blur-3xl pointer-events-none" />
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-10 relative z-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-black/5 rounded-[16px] flex items-center justify-center border border-black/10 shadow-sm">
                  <Map size={24} className="text-[#000000]" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-[#000000] tracking-tight">Roadmap Belajar</h2>
                  <p className="text-xs font-bold text-[#959597] uppercase tracking-widest mt-1">Langkah Demi Langkah</p>
                </div>
              </div>
              <span className="bg-[#000000] text-white font-black text-sm px-5 py-2.5 rounded-full shadow-md shrink-0">
                {roadmap?.recommendations?.length || 0} Course Rekomendasi
              </span>
            </div>

            <div className="relative ml-6 pl-10 space-y-10 py-4 before:absolute before:inset-y-0 before:left-0 before:w-1.5 before:bg-gradient-to-b before:from-[#ed1e28] before:to-[#000000] before:rounded-full z-10">
              {(roadmap?.recommendations || []).map((rec: any, index: number) => (
                <div key={index} className="relative group/item">
                  {/* Timeline bullet */}
                  <div className="absolute -left-[54px] top-2 w-10 h-10 bg-white border-[4px] border-[#000000] text-[#000000] rounded-full flex items-center justify-center text-sm font-black group-hover/item:border-[#ed1e28] group-hover/item:text-[#ed1e28] transition-colors shadow-md z-10">
                    {rec.order}
                  </div>

                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ type: "spring", stiffness: 300, damping: 24 }}
                    className="bg-white border border-[#959597]/20 shadow-sm rounded-[24px] p-6 sm:p-8 hover:border-[#000000]/30 hover:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-5">
                      <div>
                        <h3 className="text-xl font-black text-[#000000] mb-3 group-hover/item:text-[#ed1e28] transition-colors leading-tight">
                          {rec.course_title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-2.5 mt-4">
                          <span className="inline-flex items-center gap-1.5 text-xs font-black text-[#ed1e28] bg-[#ed1e28]/10 px-3 py-1.5 rounded-lg tracking-wider uppercase border border-[#ed1e28]/10">
                            <BookOpen size={14} />
                            {rec.skill}
                          </span>
                          <span className="inline-flex items-center text-xs font-black text-[#55565b] bg-[#f8f9fa] border border-[#959597]/20 px-3 py-1.5 rounded-lg uppercase tracking-wider">
                            {rec.platform}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#959597] px-2 py-1.5 bg-white rounded-lg">
                            <Clock size={14} />
                            {rec.duration}
                          </span>
                        </div>
                      </div>

                      {rec.url && (
                         <motion.a
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          href={rec.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 mt-4 md:mt-0 flex items-center justify-center gap-2 text-sm font-black text-white bg-[#000000] hover:bg-[#ed1e28] px-6 py-3.5 rounded-[16px] transition-colors duration-300 shadow-md shadow-black/20"
                        >
                          Ikuti Course <ExternalLink size={16} />
                        </motion.a>
                      )}
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </motion.div>
      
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