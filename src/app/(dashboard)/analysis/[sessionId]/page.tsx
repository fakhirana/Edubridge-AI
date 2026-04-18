"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { analysisApi } from "@/services/api";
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
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-4">
          <span className="w-12 h-12 border-[4px] border-[#ed1e28]/20 border-t-[#ed1e28] rounded-full animate-spin" />
          <p className="font-bold text-[#959597]">Memuat Hasil Analisis...</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-20 bg-white rounded-[24px] border border-[#959597]/20 shadow-sm mt-8">
        <div className="w-20 h-20 bg-[#f8f9fa] rounded-full flex items-center justify-center mb-4">
          <Sparkles size={36} className="text-[#959597]" />
        </div>
        <p className="text-xl font-bold text-[#000000] mb-2">Data Analisis Tidak Ditemukan</p>
        <p className="text-[#959597] font-medium text-sm mb-6 max-w-sm">
          Sesi yang kamu cari mungkin sudah dihapus atau tidak pernah ada.
        </p>
        <button
          onClick={() => router.back()}
          className="bg-[#ed1e28] hover:bg-[#b6252a] text-white px-6 py-3 rounded-[16px] font-bold transition-colors shadow-md shadow-[#ed1e28]/20"
        >
          Kembali ke Dashboard
        </button>
      </div>
    );
  }

  const { roadmap, match_score, job_role, skill_gaps = [], market_insights } = data;

  // ── Score color ──────────────────────────────────────────────
  let scoreColor = "#ed1e28";
  if (match_score >= 80)      scoreColor = "#16a34a";
  else if (match_score >= 60) scoreColor = "#6366f1";
  else if (match_score >= 40) scoreColor = "#d97706";

  // ── Priority config ──────────────────────────────────────────
  const priorityColor: Record<string, string> = {
    high:   "#ed1e28",
    medium: "#d97706",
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
      <div className="bg-white p-3 border border-[#959597]/20 shadow-lg rounded-[12px]">
        <p className="font-bold text-[#000000] text-sm mb-1">{d.fullName}</p>
        <div className="flex items-center gap-1.5">
          <div
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: priorityColor[d.priority] }}
          />
          <p className="text-xs font-semibold text-[#55565b]">
            {priorityLabel[d.priority] ?? d.priority}
          </p>
        </div>
        {d.gap_type === "weak" && (
          <p className="text-xs text-amber-600 mt-1">Perlu ditingkatkan</p>
        )}
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto h-full flex flex-col pb-10">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-sm font-bold text-[#959597] hover:text-[#ed1e28] transition-colors mb-6 w-max"
      >
        <ArrowLeft size={16} />
        Kembali
      </button>

      {/* Hero Header Card */}
      <div className="bg-gradient-to-br from-[#1e1e24] to-[#2b2b36] rounded-[24px] p-8 lg:p-12 text-white relative overflow-hidden shadow-xl shadow-black/5 mb-8">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-[#ed1e28]/20 blur-3xl mix-blend-screen pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-56 h-56 rounded-full bg-[#b6252a]/20 blur-2xl mix-blend-screen pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/10 px-3 py-1.5 rounded-full text-xs font-bold text-white/80 uppercase tracking-wider mb-4">
              <Target size={14} className="text-[#ed1e28]" />
              Target Profesional
            </div>
            <h1 className="text-3xl lg:text-4xl font-black mb-4">
              {job_role?.title}
            </h1>
            <p className="text-white/80 font-medium leading-relaxed max-w-2xl">
              {roadmap?.summary}
            </p>
          </div>

          <div className="shrink-0 flex flex-col items-center">
            <div className="relative">
              <div
                className="absolute inset-[-10px] rounded-full blur-xl opacity-20"
                style={{ backgroundColor: scoreColor }}
              />
              <div
                className="w-32 h-32 rounded-full border-[6px] bg-[#1e1e24] flex items-center justify-center relative z-10 shadow-inner"
                style={{ borderColor: scoreColor }}
              >
                <div className="text-center">
                  <p className="text-3xl font-black" style={{ color: scoreColor }}>
                    {match_score}%
                  </p>
                  <p className="text-[10px] font-bold text-white/60 uppercase tracking-wider mt-0.5">
                    Kecocokan
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-5 bg-white/10 backdrop-blur-sm border border-white/10 px-4 py-2 rounded-[16px] flex items-center gap-2">
              <Clock size={16} className="text-[#ed1e28]" />
              <p className="text-sm font-bold text-white">
                ~{roadmap?.estimated_weeks} Minggu Belajar
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <MarketInsightsCard insights={market_insights || {}} />
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">

        {/* Left Column — Priority Chart */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {gapChartData.length > 0 ? (
            <div className="bg-white rounded-[24px] p-7 shadow-sm border border-[#959597]/20 border-t-[6px] border-t-[#b6252a]">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#ed1e28]/10 rounded-[12px] flex items-center justify-center">
                  <Activity size={20} className="text-[#ed1e28]" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-[#000000]">
                    Prioritas Skill Gap
                  </h2>
                  <p className="text-xs text-[#959597] mt-0.5">
                    {skill_gaps.length} skill perlu dipelajari
                  </p>
                </div>
              </div>

              <div className="h-64 w-full -ml-4 pr-4">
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
                      tick={{ fill: "#55565b", fontSize: 11, fontWeight: 700 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{ fill: "#f8f9fa" }} />
                    <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={20}>
                      {gapChartData.map((entry: any, index: number) => (
                        <Cell
                          key={index}
                          fill={priorityColor[entry.priority] ?? "#959597"}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Legend — hanya tampilkan yang ada datanya */}
              <div className="flex flex-wrap gap-4 mt-6 pt-6 border-t border-[#959597]/10">
                {Object.entries(priorityColor).map(([key, color]) => {
                  const count = (skill_gaps as any[]).filter(
                    (g: any) => g.priority === key
                  ).length;
                  if (count === 0) return null;
                  return (
                    <div key={key} className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: color }}
                      />
                      <span className="text-xs font-bold text-[#55565b] capitalize">
                        Prioritas {key === "high" ? "Tinggi" : key === "medium" ? "Sedang" : "Rendah"}
                        <span className="text-[#959597] font-normal ml-1">({count})</span>
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-[24px] p-7 shadow-sm border border-[#959597]/20 flex flex-col items-center justify-center text-center h-[350px]">
              <Sparkles size={32} className="text-green-500 mb-4" />
              <p className="text-lg font-bold text-[#000000] mb-2">Tidak Ada Gap!</p>
              <p className="text-[#959597] font-medium text-sm">
                Transkripmu sudah sangat mumpuni untuk mengejar karir ini.
              </p>
            </div>
          )}

          {/* Skill Gaps Detail */}
          {skill_gaps && skill_gaps.length > 0 && (
            <div className="bg-white rounded-[24px] p-7 shadow-sm border border-[#959597]/20 border-t-[6px] border-t-orange-500">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2 w-full">Detail Rekomendasi Skill</h3>
              </div>
              <div className="space-y-2 max-h-[600px] overflow-y-auto pr-2">
                {skill_gaps.map((skill: any, idx: number) => (
                  <SkillGapItem key={idx} skill={skill} />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column — Roadmap */}
        <div className="lg:col-span-7 flex flex-col h-full">
          <div className="bg-white rounded-[24px] p-7 shadow-sm border border-[#959597]/20 border-t-[6px] border-t-[#ed1e28] h-full">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#ed1e28]/10 rounded-[12px] flex items-center justify-center">
                  <Map size={20} className="text-[#ed1e28]" />
                </div>
                <h2 className="text-xl font-bold text-[#000000]">Roadmap Belajar</h2>
              </div>
              <span className="bg-[#f8f9fa] border border-[#959597]/20 text-[#55565b] font-bold text-sm px-4 py-1.5 rounded-full shrink-0">
                {roadmap?.recommendations?.length || 0} Course Rekomendasi
              </span>
            </div>

            <div className="relative border-l-2 border-[#f8f9fa] ml-5 pl-8 space-y-8 py-2">
              {(roadmap?.recommendations || []).map((rec: any, index: number) => (
                <div key={index} className="relative group">
                  {/* Timeline bullet */}
                  <div className="absolute -left-[45px] top-1 w-8 h-8 bg-white border-[3px] border-[#ed1e28] text-[#ed1e28] rounded-full flex items-center justify-center text-xs font-black group-hover:bg-[#ed1e28] group-hover:text-white transition-colors shadow-sm">
                    {rec.order}
                  </div>

                  <div className="bg-[#f8f9fa] border border-[#959597]/10 rounded-[16px] p-5 hover:border-[#ed1e28]/30 hover:shadow-md hover:bg-white transition-all">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div>
                        <h3 className="font-bold text-[#000000] text-base mb-2 group-hover:text-[#ed1e28] transition-colors leading-snug">
                          {rec.course_title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-2 mt-3">
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#ed1e28] bg-[#ed1e28]/10 px-2.5 py-1 rounded-[6px] tracking-wide">
                            <BookOpen size={12} />
                            {rec.skill}
                          </span>
                          <span className="inline-flex items-center text-[11px] font-bold text-[#55565b] bg-white border border-[#959597]/20 px-2.5 py-1 rounded-[6px]">
                            {rec.platform}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#959597] px-1 py-1">
                            <Clock size={12} />
                            {rec.duration}
                          </span>
                        </div>
                      </div>

                      {rec.url && (
                        
                         <a href={rec.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 mt-2 md:mt-0 flex items-center gap-1.5 text-xs font-bold text-white bg-[#ed1e28] hover:bg-[#b6252a] px-4 py-2.5 rounded-[12px] transition-colors shadow-md shadow-[#ed1e28]/20"
                        >
                          Ikuti Course <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}