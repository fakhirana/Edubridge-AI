"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuthStore } from "@/store/authStore";
import { analysisApi, transcriptApi } from "@/services/api";
import { Upload, BarChart2, GitCompare, Clock, TrendingUp, Sparkles, ArrowRight, Activity } from "lucide-react";

export default function DashboardPage() {
  const { user } = useAuthStore();
  const [history, setHistory] = useState<any[]>([]);
  const [transcripts, setTranscripts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [historyRes, transcriptRes] = await Promise.all([
          analysisApi.history(),
          transcriptApi.list(),
        ]);
        setHistory(historyRes.data.sessions || []);
        setTranscripts(transcriptRes.data.data?.transcripts || []);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const quickActions = [
    {
      href: "/upload",
      icon: Upload,
      label: "Unggah Transkrip",
      desc: "Mulai perjalanan karirmu.",
    },
    {
      href: "/analysis",
      icon: BarChart2,
      label: "Lihat Analisis",
      desc: "Evaluasi kesesuaian skill.",
    },
    {
      href: "/compare",
      icon: GitCompare,
      label: "Bandingkan Karir",
      desc: "Timbang opsi path terbaik.",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      {/* Telkom Literal Palette Hero Banner: Soft Light Gray */}
      <div className="relative bg-[#ffffff] bg-gradient-to-br from-[#ffffff] to-[#959597]/10 p-10 sm:p-14 rounded-none rounded-br-[80px] overflow-hidden shadow-sm border border-[#959597]/20 border-b-8 border-b-[#ed1e28]">
        {/* Artistic Overlay Graphics */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] border-[60px] border-[#959597]/10 rounded-full -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>
        <div className="absolute bottom-10 right-20 w-40 h-40 bg-[#ed1e28]/10 rounded-full pointer-events-none blur-2xl"></div>
        <div className="absolute top-1/2 right-24 w-6 h-6 border-2 border-[#b6252a]/30 rounded-sm rotate-45 pointer-events-none shadow-sm"></div>

        <div className="relative z-10 max-w-2xl">
          <p className="text-[#55565b] font-bold tracking-widest uppercase text-xs mb-3 flex items-center gap-2">
            <span className="w-8 h-0.5 bg-[#ed1e28] inline-block"></span>
            EduBridge Intelligence
          </p>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-tight mb-4 text-[#000000]">
            Selamat Datang, <br/><span className="text-[#b6252a]">{user?.name?.split(" ")[0]}</span>.
          </h1>
          <p className="text-sm sm:text-base font-medium text-[#55565b] max-w-lg leading-relaxed mb-8">
            Sebuah pendekatan mutakhir untuk merancang masa depan Anda berlandaskan Modern Technology & Firm Principles.
          </p>
          <Link href="/upload" className="inline-flex items-center justify-center bg-[#b6252a] text-[#ffffff] px-8 py-3.5 rounded-none rounded-tl-xl rounded-br-xl font-bold tracking-wide hover:bg-[#ed1e28] transition-colors shadow-md shadow-[#b6252a]/20">
            Unggah Transkrip
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 px-4 sm:px-0">
        
        {/* Left Column: Timeline / Main Content (span 8) */}
        <div className="lg:col-span-8 space-y-10">
          
          <div className="flex items-end justify-between border-b border-[#959597]/30 pb-4">
            <div>
              <h2 className="text-3xl font-black text-[#000000] tracking-tighter">Riwayat Analisis</h2>
              <p className="text-[#55565b] font-medium text-sm mt-1">Jejak eksplorasi karir Anda</p>
            </div>
            <div className="text-right">
              <span className="text-4xl font-black text-[#b6252a]">{history.length}</span>
              <span className="text-xs font-bold text-[#959597] block -mt-1 uppercase tracking-widest">Total</span>
            </div>
          </div>

          <div className="relative p-6 sm:p-10 bg-[#ffffff] border border-[#959597]/20 rounded-[32px] shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#959597]/10 rounded-full blur-[80px] -translate-y-1/2 pointer-events-none"></div>
            {isLoading ? (
              <div className="py-20 flex justify-center items-center">
                <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#b6252a]"></div>
              </div>
            ) : history.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 bg-[#ffffff] border border-[#959597]/20 rounded-[24px]">
                <div className="w-16 h-16 bg-[#ffffff] border border-[#959597]/30 shadow-sm flex items-center justify-center mb-6 rotate-3">
                  <div className="w-4 h-4 bg-[#ed1e28] rounded-full"></div>
                </div>
                <p className="text-[#000000] font-extrabold text-xl">Kanvas Kosong</p>
                <p className="text-[#55565b] font-medium text-sm mt-2 text-center max-w-sm">Mulai rancang arsitektur masa depan Anda sekarang.</p>
              </div>
            ) : (
              <div className="relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-[#b6252a]/20 before:to-transparent z-10">
                {history.slice(0, 5).map((session, i) => (
                  <div key={session.session_id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group mb-8 last:mb-0">
                    <div className="flex items-center justify-center w-16 h-16 rounded-full border-4 border-[#ffffff] bg-[#b6252a] text-[#ffffff] shadow-sm shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-transform group-hover:scale-110">
                      <span className="font-bold text-xs">{session.match_score}%</span>
                    </div>
                    
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-[24px] bg-[#ffffff] border border-[#959597]/20 shadow-sm group-hover:shadow-md transition-all duration-300 group-hover:border-[#b6252a]/50 relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-1.5 h-full bg-[#959597]/20 group-hover:bg-[#b6252a] transition-colors"></div>
                      
                      <div className="flex justify-between items-start mb-3 pl-2">
                        <div className="space-y-1">
                          <p className="font-extrabold text-[#000000] text-lg leading-tight">{session.job_role}</p>
                          <p className="text-xs font-bold text-[#959597] flex items-center gap-1.5">
                            <Clock size={12} className="text-[#b6252a]/80" />
                            {new Date(session.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
                          </p>
                        </div>
                        <Link href={`/analysis/${session.session_id}`} className="w-8 h-8 rounded-full bg-[#959597]/10 text-[#ed1e28] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-[#ed1e28] hover:text-[#ffffff]">
                          <ArrowRight size={14} />
                        </Link>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 mt-4 pl-2">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[8px] bg-[#ffffff] border border-[#959597]/30 text-[#55565b] text-[10px] font-bold uppercase tracking-widest shadow-sm">
                          <Sparkles size={10} className="text-[#000000]" /> Analisis Penuh
                        </span>
                        {session.match_score > 80 && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[8px] bg-[#ffffff] border border-[#ed1e28]/50 text-[#b6252a] text-[10px] font-bold uppercase tracking-widest shadow-sm">
                            <TrendingUp size={10} /> Rekomendasi Utama
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          {history.length > 5 && (
            <div className="text-center pt-4">
              <Link href="/analysis" className="inline-flex items-center gap-2 text-sm font-bold text-[#b6252a] hover:text-[#ed1e28] uppercase tracking-widest decoration-2 underline-offset-4 hover:underline transition-all">
                Lihat Semua Arsip <TrendingUp size={16}/>
              </Link>
            </div>
          )}
        </div>

        {/* Right Column: Stats & Actions (span 4) */}
        <div className="lg:col-span-4 space-y-10">
          
          <div>
            <h3 className="text-xs font-black text-[#959597] uppercase tracking-widest mb-6 flex items-center gap-2">
              <span className="w-4 h-4 bg-[#959597]/20 grid place-items-center"><span className="w-1.5 h-1.5 bg-[#55565b] rounded-full"></span></span> Metrik Utama
            </h3>
            <div className="space-y-4 relative z-10">
              <div className="bg-[#ffffff] p-6 rounded-[24px] border border-[#959597]/20 shadow-[0_4px_24px_rgba(0,0,0,0.02)] flex justify-between items-end group hover:border-[#b6252a]/50 transition-all duration-300">
                <div>
                  <p className="text-[#959597] text-xs font-bold uppercase tracking-widest mb-1 flex items-center gap-1.5"><TrendingUp size={12}/> Skor Tertinggi</p>
                  <p className="text-5xl font-black text-[#000000] tracking-tighter">
                    {history.length > 0 ? Math.max(...history.map((h) => h.match_score)) : "0"}<span className="text-2xl text-[#ed1e28]">%</span>
                  </p>
                </div>
              </div>
              
              <div className="bg-[#ffffff] p-6 rounded-[24px] border border-[#959597]/20 shadow-[0_4px_24px_rgba(0,0,0,0.02)] flex justify-between items-end group hover:border-[#b6252a]/50 transition-all duration-300">
                <div>
                  <p className="text-[#959597] text-xs font-bold uppercase tracking-widest mb-1 flex items-center gap-1.5"><Activity size={12}/> Transkrip Disimpan</p>
                  <p className="text-5xl font-black text-[#000000] tracking-tighter">
                    {transcripts.length}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-black text-[#959597] uppercase tracking-widest mb-6 flex items-center gap-2">
              <span className="w-4 h-4 bg-[#959597]/20 grid place-items-center"><span className="w-1.5 h-1.5 bg-[#55565b]"></span></span> Akses Cepat
            </h3>
            <div className="flex flex-col border-t border-[#959597]/20">
              {quickActions.map(({ href, label, desc }, idx) => (
                <Link
                  key={href}
                  href={href}
                  className="group flex flex-col p-4 border-b border-transparent rounded-[16px] hover:bg-[#959597]/10 transition-colors duration-300"
                >
                  <h4 className="text-[#000000] font-extrabold text-lg group-hover:text-[#b6252a] transition-colors duration-300 flex justify-between items-center">
                    {label}
                    <span className="text-[#959597] group-hover:text-[#ed1e28] group-hover:translate-x-1 transition-all">→</span>
                  </h4>
                  <p className="text-[#55565b] text-xs font-medium mt-1">{desc}</p>
                </Link>
              ))}
            </div>
          </div>
          
        </div>

      </div>
    </div>
  );
}