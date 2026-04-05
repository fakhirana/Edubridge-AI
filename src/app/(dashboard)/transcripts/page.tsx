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
  Pencil
} from "lucide-react";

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

  return (
    <div className="max-w-7xl mx-auto pb-12">
      <div className="mb-10">
        <h1 className="text-3xl font-black text-[#000000]">Manajemen Transkrip</h1>
        <p className="text-[#959597] font-medium mt-2">Daftar dokumen akademik yang telah kamu unggah.</p>
      </div>

      <div className="bg-white rounded-[24px] p-6 sm:p-8 shadow-sm border border-[#959597]/20 border-t-[6px] border-t-[#ed1e28] min-h-[500px]">
        {isFetching ? (
          <div className="flex justify-center items-center h-64">
            <span className="w-10 h-10 border-[4px] border-[#ed1e28]/20 border-t-[#ed1e28] rounded-full animate-spin" />
          </div>
        ) : transcripts.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center h-64">
            <div className="w-20 h-20 bg-[#f8f9fa] rounded-full flex items-center justify-center mb-4">
              <FileText size={36} className="text-[#959597]" />
            </div>
            <p className="text-lg font-bold text-[#000000] mb-2">Belum Ada Transkrip</p>
            <p className="text-[#959597] font-medium text-sm">Kamu belum mengunggah dokumen akademik apapun.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {transcripts.map((t) => {
              const date = new Date(t.uploaded_at).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "short",
                year: "numeric"
              });

              // Status badges
              const isParsed = t.parse_status === "parsed";
              const isFailed = t.parse_status === "failed";
              const isParsing = t.parse_status === "parsing";

              return (
                <div key={t.id} className="group bg-white border border-[#959597]/20 rounded-[20px] p-6 hover:shadow-md transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="w-12 h-12 shrink-0 bg-[#f8f9fa] rounded-[14px] flex items-center justify-center text-[#ed1e28]">
                        <FileText size={24} />
                      </div>
                      
                      {/* Status Badge */}
                      <div className="shrink-0 flex items-center">
                        {isParsed && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-bold text-green-700 bg-green-50 border border-green-200 rounded-full">
                            <CheckCircle size={12} /> Sukses
                          </span>
                        )}
                        {isFailed && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-bold text-red-700 bg-red-50 border border-red-200 rounded-full">
                            <AlertCircle size={12} /> Gagal
                          </span>
                        )}
                        {isParsing && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200 rounded-full">
                            <span className="w-3 h-3 border-2 border-amber-500/30 border-t-amber-600 rounded-full animate-spin" />
                            Memproses
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <h3 className="font-bold text-[#000000] text-lg mb-1 truncate" title={t.file_name}>
                      {t.file_name || "Dokumen Transkrip"}
                    </h3>
                    
                    <div className="flex flex-col gap-2 mt-4 text-[13px] font-medium text-[#55565b]">
                      <div className="flex items-center gap-2">
                        <Clock size={16} className="text-[#959597]" />
                        {date}
                      </div>
                      {isParsed && (
                        <div className="flex items-center gap-2">
                          <CheckCircle size={16} className="text-[#16a34a]" />
                          {t.courses_count || 0} matakuliah terbaca
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-8 flex items-center justify-end gap-3 pt-5 border-t border-[#959597]/10">
                    {/* Reparse Button */}
                    {(isFailed || isParsed) && (
                      <button
                        onClick={() => handleReparse(t.id)}
                        disabled={isActionLoading === t.id}
                        className="p-2.5 rounded-[12px] bg-[#f8f9fa] border border-[#959597]/20 text-[#55565b] hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-colors disabled:opacity-50"
                        title="Pindai Ulang Dokumen"
                      >
                        <RefreshCw size={18} className={isActionLoading === t.id ? "animate-spin text-blue-600" : ""} />
                      </button>
                    )}
                    
                    {/* Delete Button */}
                    <button
                      onClick={() => handleDelete(t.id)}
                      disabled={isActionLoading === t.id}
                      className="p-2.5 rounded-[12px] bg-[#f8f9fa] border border-[#959597]/20 text-[#55565b] hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors disabled:opacity-50"
                      title="Hapus Transkrip"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
