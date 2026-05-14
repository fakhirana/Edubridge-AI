"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuthStore } from "@/store/authStore";
import { analysisApi, transcriptApi } from "@/services/api";
import { Upload, BarChart2, GitCompare, Clock, TrendingUp, Sparkles, ArrowRight, FileText, ArrowUpRight, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function DashboardPage() {
  const { user } = useAuthStore();
  const [history, setHistory] = useState<any[]>([]);
  const [transcripts, setTranscripts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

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

  const topScore = history.length > 0 ? Math.max(...history.map((h) => h.match_score)) : 0;

  // Animation variants
  const bentoVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto p-4 sm:p-6 lg:p-8 min-h-screen bg-[#f8f9fa]">
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
      >
        {/* BENTO 1: HERO (Span 2x2) */}
        <motion.div 
          variants={bentoVariants}
          className="md:col-span-2 lg:col-span-2 lg:row-span-2 relative bg-white border border-[#959597]/20 rounded-[40px] p-8 sm:p-12 overflow-hidden flex flex-col justify-between min-h-[464px] group shadow-sm"
        >
          {/* Animated Aurora Background */}
          <div className="absolute top-[-20%] right-[-10%] w-[80%] h-[80%] bg-[#ed1e28] rounded-full blur-[120px] opacity-10 group-hover:opacity-20 transition-opacity duration-1000 pointer-events-none animate-pulse" />
          <div className="absolute bottom-[-20%] left-[-10%] w-[60%] h-[60%] bg-[#ff4b55] rounded-full blur-[100px] opacity-5 pointer-events-none" />
          
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 border border-red-100 text-[#ed1e28] text-xs font-bold tracking-widest uppercase mb-8 shadow-sm">
                <Sparkles size={14} className="text-[#ed1e28]" />
                <span>EduBridge AI</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#000000] leading-[1.1] mb-6">
                Rancang<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ed1e28] to-[#ff4b55]">Masa Depanmu.</span>
              </h1>
              
              <p className="text-[#55565b] font-medium text-lg max-w-sm leading-relaxed">
                Halo, {user?.name?.split(" ")[0] || "Student"}. AI kami siap membedah transkripmu dan mencarikan peta karir terbaik.
              </p>
            </div>

            <div className="mt-10">
              <Link href="/upload" className="inline-flex items-center justify-between w-full sm:w-auto gap-6 bg-[#ed1e28] text-white px-8 py-5 rounded-[24px] font-black text-lg hover:bg-[#c2141d] transition-all hover:scale-[1.02] active:scale-[0.98] shadow-md shadow-[#ed1e28]/20">
                <span>Analisis Transkrip</span>
                <div className="w-10 h-10 rounded-full bg-white/20 text-white flex items-center justify-center">
                  <ArrowUpRight size={20} />
                </div>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* BENTO 2: HIGHEST SCORE */}
        <motion.div 
          variants={bentoVariants}
          className="md:col-span-1 lg:col-span-1 bg-gradient-to-br from-[#ed1e28] to-[#b6252a] rounded-[40px] p-8 text-white flex flex-col justify-between relative overflow-hidden min-h-[220px] group"
        >
          <TrendingUp size={120} className="absolute -right-6 -bottom-6 text-black opacity-10 group-hover:scale-110 transition-transform duration-500" />
          
          <div className="relative z-10">
            <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6">
              <TrendingUp size={24} className="text-white" />
            </div>
            <p className="text-white/80 font-bold uppercase tracking-widest text-xs mb-2">Skor Tertinggi</p>
            <div className="flex items-baseline gap-1">
              <h2 className="text-6xl font-black tracking-tighter">{topScore}</h2>
              <span className="text-3xl font-bold text-white/60">%</span>
            </div>
          </div>
        </motion.div>

        {/* BENTO 3: TOTAL TRANSCRIPTS */}
        <motion.div 
          variants={bentoVariants}
          className="md:col-span-1 lg:col-span-1 bg-white border border-gray-200 rounded-[40px] p-8 flex flex-col justify-between relative overflow-hidden min-h-[220px] hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] transition-shadow duration-300"
        >
          <FileText size={120} className="absolute -right-6 -bottom-6 text-gray-100 opacity-50" />
          
          <div className="relative z-10">
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-6 text-black">
              <FileText size={24} />
            </div>
            <p className="text-gray-500 font-bold uppercase tracking-widest text-xs mb-2">Dokumen Disimpan</p>
            <h2 className="text-6xl font-black tracking-tighter text-black">{transcripts.length}</h2>
          </div>
        </motion.div>

        {/* BENTO 4: QUICK ACTION - COMPARE */}
        <motion.div 
          variants={bentoVariants}
          className="md:col-span-1 lg:col-span-1 bg-white border border-gray-200 rounded-[40px] p-8 flex flex-col justify-between hover:bg-gray-50 transition-colors duration-300 min-h-[220px] group cursor-pointer"
        >
          <Link href="/compare" className="w-full h-full flex flex-col justify-between">
            <div className="w-14 h-14 rounded-full bg-gray-100 text-black flex items-center justify-center group-hover:scale-110 group-hover:bg-[#ed1e28] group-hover:text-white transition-all duration-300">
              <GitCompare size={24} />
            </div>
            <div>
              <h3 className="text-xl font-black text-black mb-1">Bandingkan<br/>Karir</h3>
              <p className="text-gray-500 text-sm font-medium">Timbang opsi terbaik</p>
            </div>
          </Link>
        </motion.div>

        {/* BENTO 5: QUICK ACTION - HISTORY */}
        <motion.div 
          variants={bentoVariants}
          className="md:col-span-1 lg:col-span-1 bg-[#f4f4f5] border border-gray-200 rounded-[40px] p-8 flex flex-col justify-between hover:bg-gray-200 transition-colors duration-300 min-h-[220px] group cursor-pointer"
        >
          <Link href="/analysis" className="w-full h-full flex flex-col justify-between">
            <div className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center group-hover:scale-110 shadow-sm transition-all duration-300">
              <BarChart2 size={24} />
            </div>
            <div>
              <h3 className="text-xl font-black text-black mb-1">Semua<br/>Analisis</h3>
              <p className="text-gray-500 text-sm font-medium">Lihat rekam jejak</p>
            </div>
          </Link>
        </motion.div>
      </motion.div>

      {/* RECENT HISTORY LIST */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="mt-6 bg-white border border-gray-200 rounded-[40px] p-6 sm:p-10"
      >
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-black tracking-tight">Analisis Terkini</h2>
            <p className="text-gray-500 font-medium mt-1">Eksplorasi yang baru saja kamu lakukan</p>
          </div>
          <Link href="/analysis" className="hidden sm:flex w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 items-center justify-center transition-colors">
            <ArrowRight size={20} className="text-black" />
          </Link>
        </div>

        {isLoading ? (
          <div className="py-16 flex justify-center items-center">
            <div className="w-12 h-12 border-[4px] border-gray-200 border-t-[#ed1e28] rounded-full animate-spin" />
          </div>
        ) : history.length === 0 ? (
          <div className="py-16 flex flex-col items-center justify-center text-center bg-gray-50 rounded-[32px] border border-dashed border-gray-300">
            <motion.div 
              animate={{ y: [0, -10, 0] }} 
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-sm mb-4"
            >
              <Activity size={32} className="text-gray-400" />
            </motion.div>
            <h3 className="text-xl font-bold text-black mb-2">Belum ada aktivitas</h3>
            <p className="text-gray-500 max-w-sm">Kamu belum pernah menganalisis transkrip apapun. Mulai sekarang untuk melihat hasilnya di sini.</p>
          </div>
        ) : (
          <div>
            <div className="flex flex-col gap-3">
              <AnimatePresence mode="popLayout">
                {history.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage).map((session, index) => (
                  <motion.div
                    key={session.session_id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <Link 
                      href={`/analysis/${session.session_id}`} 
                      className="group flex flex-col sm:flex-row sm:items-center justify-between p-5 sm:p-6 rounded-[28px] bg-white border border-transparent hover:border-[#ed1e28]/20 hover:bg-red-50/30 transition-all duration-300 gap-4 hover:shadow-[0_10px_30px_-10px_rgba(237,30,40,0.1)] hover:-translate-y-1"
                    >
                      <div className="flex items-center gap-5">
                        <div className="w-16 h-16 rounded-[20px] bg-red-50 text-[#ed1e28] flex items-center justify-center font-black text-xl shrink-0 group-hover:scale-110 group-hover:bg-[#ed1e28] group-hover:text-white transition-all duration-300 shadow-sm">
                          {session.match_score}%
                        </div>
                        <div>
                          <h4 className="font-bold text-xl text-black group-hover:text-[#ed1e28] transition-colors">{session.job_role}</h4>
                          <div className="flex items-center gap-3 mt-1 text-sm font-medium text-gray-500">
                            <span className="flex items-center gap-1.5"><Clock size={14} className="text-[#959597]" /> {new Date(session.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-end sm:justify-center w-12 h-12 rounded-full sm:bg-white sm:shadow-sm sm:border sm:border-gray-100 sm:group-hover:bg-[#ed1e28] sm:group-hover:border-[#ed1e28] sm:group-hover:text-white transition-all text-gray-400 self-end sm:self-auto">
                        <ArrowRight size={20} className="sm:group-hover:translate-x-1 transition-transform" />
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            
            {/* Pagination Controls */}
            {Math.ceil(history.length / itemsPerPage) > 1 && (
              <div className="flex items-center justify-center gap-4 mt-8 pt-6 border-t border-gray-100">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="w-10 h-10 rounded-full flex items-center justify-center border border-gray-200 text-gray-500 hover:bg-[#ed1e28] hover:text-white hover:border-[#ed1e28] transition-all disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-gray-500 disabled:hover:border-gray-200"
                >
                  <ChevronLeft size={18} />
                </button>
                
                <div className="flex items-center gap-2">
                  {Array.from({ length: Math.ceil(history.length / itemsPerPage) }).map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentPage(idx + 1)}
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                        currentPage === idx + 1 
                          ? "bg-[#ed1e28] w-8" 
                          : "bg-gray-300 hover:bg-gray-400"
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={() => setCurrentPage(prev => Math.min(Math.ceil(history.length / itemsPerPage), prev + 1))}
                  disabled={currentPage === Math.ceil(history.length / itemsPerPage)}
                  className="w-10 h-10 rounded-full flex items-center justify-center border border-gray-200 text-gray-500 hover:bg-[#ed1e28] hover:text-white hover:border-[#ed1e28] transition-all disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-gray-500 disabled:hover:border-gray-200"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}