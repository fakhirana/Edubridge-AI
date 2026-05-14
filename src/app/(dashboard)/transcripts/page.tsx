"use client";

import { useEffect, useState } from "react";
import { transcriptApi } from "@/services/api";
import {
  FileText,
  Trash2,
  RefreshCw,
  Clock,
  CheckCircle,
  AlertCircle,
  Pencil,
  FileSearch,
  ChevronRight
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function TranscriptsPage() {
  const [transcripts, setTranscripts] = useState<any[]>([]);
  const [isFetching, setIsFetching] = useState(true);
  const [isActionLoading, setIsActionLoading] = useState<string | null>(null);

  const fetchTranscripts = async () => {
    setIsFetching(true);
    try {
      const res = await transcriptApi.list();
      setTranscripts(res.data.data?.transcripts || []);
    } catch (err) {
      console.error(err);
    } finally {
      setIsFetching(false);
    }
  };

  useEffect(() => {
    fetchTranscripts();
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm("Hapus permanen transkrip ini?")) return;
    setIsActionLoading(id);
    try {
      await transcriptApi.delete(id);
      setTranscripts((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error(err);
      alert("Gagal menghapus transkrip.");
    } finally {
      setIsActionLoading(null);
    }
  };

  const handleReparse = async (id: string) => {
    if (!window.confirm("Pindai ulang dokumen ini? Waktu pemrosesan mungkin butuh beberapa detik.")) return;
    setIsActionLoading(id);
    try {
      await transcriptApi.reparse(id);
      await fetchTranscripts(); // Reload the list
    } catch (err) {
      console.error(err);
      alert("Gagal melakukan pemindaian ulang.");
    } finally {
      setIsActionLoading(null);
    }
  };

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 350, damping: 25 } },
  };

  return (
    <div className="max-w-7xl mx-auto pb-12 relative min-h-screen">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#ed1e28]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-[#000000]/5 rounded-full blur-[100px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mb-10 relative z-10"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-[#ed1e28]/20 text-[#ed1e28] text-sm font-black mb-5 shadow-sm">
          <FileSearch size={16} />
          <span>Rekam Akademik</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-[#000000] tracking-tight">
          Manajemen <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ed1e28] to-[#ff4b55]">Transkrip</span>
        </h1>
        <p className="text-[#55565b] font-medium mt-4 text-lg max-w-2xl leading-relaxed">
          Kelola dan pantau seluruh dokumen akademik yang telah kamu unggah dalam satu dasbor yang komprehensif.
        </p>
      </motion.div>

      <div className="bg-white/80 backdrop-blur-xl rounded-[32px] p-6 sm:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#959597]/20 border-t-[8px] border-t-[#ed1e28] min-h-[500px] relative z-10 overflow-hidden group">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-[#ed1e28]/5 blur-3xl group-hover:bg-[#ed1e28]/10 transition-colors duration-500 pointer-events-none" />

        <AnimatePresence mode="wait">
          {isFetching ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col justify-center items-center h-80 gap-5"
            >
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 border-[4px] border-[#ed1e28]/20 rounded-full" />
                <div className="absolute inset-0 border-[4px] border-[#ed1e28] rounded-full border-t-transparent animate-spin" />
              </div>
              <p className="text-[#55565b] font-bold text-lg animate-pulse tracking-wide">Memuat data transkrip...</p>
            </motion.div>
          ) : transcripts.length === 0 ? (
            <motion.div 
              key="empty"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center justify-center text-center h-[500px] relative"
            >
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="relative mb-8 group/empty"
              >
                <div className="absolute inset-0 bg-[#ed1e28]/10 rounded-full blur-2xl transition-all duration-500 animate-pulse" />
                <div className="w-28 h-28 bg-gradient-to-br from-white to-[#f8f9fa] border border-[#959597]/20 rounded-full flex items-center justify-center relative shadow-xl">
                  <FileText size={48} className="text-[#ed1e28] drop-shadow-sm" />
                </div>
              </motion.div>
              <h3 className="text-3xl font-black text-[#000000] mb-3 tracking-tight">Belum Ada Transkrip</h3>
              <p className="text-[#55565b] font-medium text-lg max-w-md leading-relaxed">
                Kamu belum mengunggah dokumen akademik apapun. Mulai unggah transkrip untuk melihat riwayat studimu di sini.
              </p>
            </motion.div>
          ) : (
            <motion.div 
              key="grid"
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {transcripts.map((t) => {
                const date = new Date(t.uploaded_at).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "short",
                  year: "numeric"
                });

                const isParsed = t.parse_status === "parsed";
                const isFailed = t.parse_status === "failed";
                const isParsing = t.parse_status === "parsing";

                return (
                  <motion.div 
                    variants={itemVariants}
                    key={t.id} 
                    className="group/card bg-white border border-[#959597]/10 rounded-[24px] p-8 shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(237,30,40,0.15)] hover:border-[#ed1e28]/30 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
                  >
                    {/* Decorative gradient blob on hover */}
                    <div className="absolute -right-20 -top-20 w-40 h-40 bg-gradient-to-br from-[#ed1e28]/5 to-transparent rounded-full opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none" />

                    <div>
                      <div className="flex items-start justify-between gap-4 mb-6 relative z-10">
                        <div className="w-16 h-16 shrink-0 bg-white border border-[#959597]/10 rounded-[20px] flex items-center justify-center text-[#ed1e28] shadow-[0_8px_16px_rgba(0,0,0,0.06)] group-hover/card:scale-110 transition-transform duration-300">
                          <FileText size={32} />
                        </div>
                        
                        <div className="shrink-0 flex items-center">
                          {isParsed && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-black text-emerald-700 bg-emerald-50 border border-emerald-200/60 rounded-[10px] shadow-sm tracking-wider uppercase">
                              <CheckCircle size={14} className="text-emerald-500" /> Sukses
                            </span>
                          )}
                          {isFailed && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-black text-rose-700 bg-rose-50 border border-rose-200/60 rounded-[10px] shadow-sm tracking-wider uppercase">
                              <AlertCircle size={14} className="text-rose-500" /> Gagal
                            </span>
                          )}
                          {isParsing && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-black text-amber-700 bg-amber-50 border border-amber-200/60 rounded-[10px] shadow-sm tracking-wider uppercase">
                              <RefreshCw size={14} className="animate-spin text-amber-500" />
                              Memproses
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <div className="relative z-10">
                        <h3 className="font-black text-[#000000] text-xl mb-2 line-clamp-2 leading-tight group-hover/card:text-[#ed1e28] transition-colors" title={t.file_name}>
                          {t.file_name || "Dokumen Transkrip"}
                        </h3>
                        
                        <div className="flex flex-col gap-3 mt-5 text-sm font-medium text-[#55565b]">
                          <div className="flex items-center gap-3 bg-[#f8f9fa] px-4 py-2.5 rounded-[12px] border border-[#959597]/5">
                            <Clock size={16} className="text-[#959597]" />
                            <span>Diunggah <span className="text-[#000000] font-bold">{date}</span></span>
                          </div>
                          {isParsed && (
                            <div className="flex items-center gap-3 bg-emerald-50/50 px-4 py-2.5 rounded-[12px] border border-emerald-100/50">
                              <CheckCircle size={16} className="text-emerald-500" />
                              <span className="text-emerald-700"><span className="font-black">{t.courses_count || 0}</span> Mata kuliah terbaca</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 flex items-center justify-between gap-3 pt-6 border-t border-[#959597]/10 relative z-10">
                      <div className="text-[11px] font-black uppercase tracking-widest text-[#959597] flex items-center gap-1.5 group-hover/card:text-[#ed1e28] transition-colors cursor-pointer bg-white px-3 py-1.5 rounded-lg border border-transparent group-hover/card:border-[#ed1e28]/20 group-hover/card:bg-[#ed1e28]/5">
                        Lihat Detail <ChevronRight size={14} />
                      </div>

                      <div className="flex items-center gap-2">
                        {/* Reparse Button */}
                        {(isFailed || isParsed) && (
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={(e) => { e.stopPropagation(); handleReparse(t.id); }}
                            disabled={isActionLoading === t.id}
                            className="p-3 rounded-[14px] bg-white border border-[#959597]/20 text-[#55565b] hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 shadow-sm transition-colors disabled:opacity-50"
                            title="Pindai Ulang Dokumen"
                          >
                            <RefreshCw size={18} className={isActionLoading === t.id ? "animate-spin text-blue-600" : ""} />
                          </motion.button>
                        )}
                        
                        {/* Delete Button */}
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={(e) => { e.stopPropagation(); handleDelete(t.id); }}
                          disabled={isActionLoading === t.id}
                          className="p-3 rounded-[14px] bg-white border border-[#959597]/20 text-[#55565b] hover:bg-red-50 hover:text-red-600 hover:border-red-200 shadow-sm transition-colors disabled:opacity-50"
                          title="Hapus Transkrip"
                        >
                          <Trash2 size={18} />
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
