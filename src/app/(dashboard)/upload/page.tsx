"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { transcriptApi } from "@/services/api";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Upload, 
  FileText, 
  CheckCircle, 
  AlertCircle,
  FileSearch,
  Sparkles,
  ArrowRight,
  BookOpen
} from "lucide-react";

export default function UploadPage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped?.type === "application/pdf") {
      setFile(dropped);
      setError("");
    } else {
      setError("Hanya file PDF yang diperbolehkan.");
    }
  }, []);

  const handleUpload = async () => {
    if (!file) return;
    setIsUploading(true);
    setError("");

    try {
      const res = await transcriptApi.upload(file);
      setResult(res.data);
    } catch (err: any) {
      setError(
        err.response?.data?.detail || "Upload gagal. Pastikan file PDF yang diunggah valid."
      );
    } finally {
      setIsUploading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 0.5, staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 350, damping: 25 } }
  };

  const checkItemVariants = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <div className="max-w-7xl mx-auto h-full flex flex-col relative min-h-screen">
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
          Upload Transkrip <span className="text-[#ed1e28]">.</span>
        </h1>
        <p className="text-[#959597] font-medium mt-1">
          Unggah dokumen akademik (KHS) kamu untuk analisis karir cerdas
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 flex-1 items-start relative z-10 pt-4">
        {/* Left Column - Info & Instructions */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-5 flex flex-col gap-8"
        >
          <div className="bg-gradient-to-br from-[#ed1e28] to-[#b6252a] rounded-[32px] p-8 sm:p-10 text-white relative overflow-hidden shadow-[0_20px_40px_-15px_rgba(237,30,40,0.3)]">
            {/* Decorative circles */}
            <div className="absolute top-0 right-0 -mr-8 -mt-8 w-40 h-40 rounded-full bg-white/10 blur-2xl animate-pulse"></div>
            <div className="absolute bottom-0 left-0 -ml-8 -mb-8 w-32 h-32 rounded-full bg-black/10 blur-xl"></div>
            
            <div className="relative z-10">
              <Sparkles className="w-10 h-10 mb-6 text-white/90" />
              <h2 className="text-3xl font-black mb-3 leading-tight">Mulai Perjalanan Karirmu</h2>
              <p className="text-white/80 font-medium text-base leading-relaxed mb-8">
                Sistem AI kami akan mengekstrak matakuliah yang telah kamu ambil, 
                mengidentifikasi keahlian terpendammu, dan mencocokkannya dengan peran profesional di industri.
              </p>
              
              <motion.ul 
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="space-y-5"
              >
                <motion.li variants={checkItemVariants} className="flex items-start gap-4">
                  <div className="p-2 rounded-full bg-white/20">
                    <CheckCircle size={16} className="text-white" />
                  </div>
                  <span className="font-bold text-white/90 mt-0.5">Ekstraksi Matakuliah Otomatis</span>
                </motion.li>
                <motion.li variants={checkItemVariants} className="flex items-start gap-4">
                  <div className="p-2 rounded-full bg-white/20">
                    <CheckCircle size={16} className="text-white" />
                  </div>
                  <span className="font-bold text-white/90 mt-0.5">Identifikasi Skill dari Transkrip</span>
                </motion.li>
                <motion.li variants={checkItemVariants} className="flex items-start gap-4">
                  <div className="p-2 rounded-full bg-white/20">
                    <CheckCircle size={16} className="text-white" />
                  </div>
                  <span className="font-bold text-white/90 mt-0.5">Saran Karir Berbasis AI</span>
                </motion.li>
              </motion.ul>
            </div>
          </div>
        </motion.div>

        {/* Right Column - Upload Zone or Result */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="lg:col-span-7 flex flex-col"
        >
          <AnimatePresence mode="wait">
            {result ? (
              <motion.div 
                key="result"
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="bg-white/80 backdrop-blur-xl rounded-[32px] p-8 lg:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#959597]/20 border-t-[8px] border-t-green-500"
              >
                <motion.div variants={itemVariants} className="flex items-center gap-5 mb-8 pb-6 border-b border-[#959597]/10">
                  <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center">
                    <CheckCircle className="text-green-500 w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-[#000000]">
                      Transkrip Berhasil Diproses!
                    </h3>
                    <p className="text-base font-medium text-[#959597]">{result.message}</p>
                  </div>
                </motion.div>

                <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-[#f8f9fa] rounded-[24px] p-6 border border-[#959597]/10">
                    <div className="flex items-center gap-3 mb-2">
                      <BookOpen size={20} className="text-[#959597]" />
                      <p className="text-xs font-bold text-[#959597] uppercase tracking-wider">Matakuliah</p>
                    </div>
                    <p className="text-4xl font-black text-[#000000]">
                      {result.courses_parsed}
                    </p>
                  </div>
                  <div className="bg-[#ed1e28]/5 rounded-[24px] p-6 border border-[#ed1e28]/20">
                    <div className="flex items-center gap-3 mb-2">
                      <Sparkles size={20} className="text-[#ed1e28]" />
                      <p className="text-xs font-bold text-[#ed1e28] uppercase tracking-wider">Skill Ditemukan</p>
                    </div>
                    <p className="text-4xl font-black text-[#b6252a]">
                      {result.skills_identified?.length || 0}
                    </p>
                  </div>
                </motion.div>

                {result.skills_identified?.length > 0 && (
                  <motion.div variants={itemVariants} className="mb-10">
                    <p className="text-sm font-black text-[#000000] mb-4 uppercase tracking-widest">
                      Top Skill Terdeteksi
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {result.skills_identified.map((skill: string) => (
                        <span
                          key={skill}
                          className="bg-white border border-[#959597]/20 text-[#55565b] text-sm px-4 py-2 rounded-full font-bold shadow-sm hover:border-[#ed1e28]/30 transition-colors cursor-default"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                )}

                <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => router.push("/analysis")}
                    className="flex-1 flex items-center justify-center gap-2 bg-[#ed1e28] hover:bg-[#b6252a] text-white py-4 px-6 rounded-[20px] font-bold transition-all shadow-md shadow-[#ed1e28]/20 hover:-translate-y-1"
                  >
                    Lanjut ke Analisis Karir
                    <ArrowRight size={18} />
                  </button>
                  <button
                    onClick={() => {
                      setResult(null);
                      setFile(null);
                    }}
                    className="flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-[#000000] py-4 px-8 rounded-[20px] font-bold transition-all border border-[#959597]/20 hover:border-gray-300"
                  >
                    Upload Lagi
                  </button>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div 
                key="upload"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white/80 backdrop-blur-xl rounded-[32px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#959597]/20"
              >
                <div
                  onDrop={handleDrop}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  className={`relative overflow-hidden border-2 border-dashed rounded-[24px] p-12 lg:p-20 text-center transition-all duration-300 cursor-pointer mb-8 group ${
                    isDragging
                      ? "border-[#ed1e28] bg-[#ed1e28]/10 scale-[0.98] shadow-[0_0_30px_rgba(237,30,40,0.2)]"
                      : "border-[#959597]/30 hover:border-[#ed1e28]/50 hover:bg-[#ed1e28]/5 hover:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.05)]"
                  }`}
                  onClick={() => document.getElementById("file-input")?.click()}
                >
                  <input
                    id="file-input"
                    type="file"
                    accept=".pdf"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) {
                        setFile(f);
                        setError("");
                      }
                    }}
                  />

                  {file ? (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center relative z-10"
                    >
                      <div className="w-24 h-24 bg-[#ed1e28]/10 rounded-full flex items-center justify-center mb-5 border border-[#ed1e28]/20 shadow-sm">
                        <FileText className="w-12 h-12 text-[#ed1e28]" />
                      </div>
                      <p className="font-black text-[#000000] text-xl max-w-xs truncate mb-1">{file.name}</p>
                      <p className="text-sm font-bold text-[#959597]">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </motion.div>
                  ) : (
                    <div className="flex flex-col items-center relative z-10">
                      <motion.div 
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        className="relative mb-6 group-hover:-translate-y-2 transition-transform duration-300"
                      >
                        <div className="absolute inset-0 bg-[#ed1e28]/10 rounded-full blur-xl group-hover:bg-[#ed1e28]/20 transition-all duration-500" />
                        <div className="w-24 h-24 bg-gradient-to-br from-white to-[#f8f9fa] border border-[#959597]/20 rounded-full flex items-center justify-center relative shadow-md">
                          <Upload className="w-10 h-10 text-[#ed1e28] drop-shadow-sm" />
                        </div>
                      </motion.div>
                      <h3 className="text-2xl font-black text-[#000000] mb-2">
                        Pilih atau Drop Transkrip (PDF)
                      </h3>
                      <p className="text-base font-medium text-[#55565b]">
                        Pastikan ukuran file maksimal <span className="font-bold text-[#ed1e28]">10MB</span>
                      </p>
                    </div>
                  )}
                </div>

                <AnimatePresence>
                  {error && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex items-center gap-3 bg-red-50 border border-red-100 text-red-600 px-5 py-4 rounded-[16px] text-sm font-bold mb-8 shadow-sm"
                    >
                      <AlertCircle size={20} />
                      {error}
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  onClick={handleUpload}
                  disabled={!file || isUploading}
                  className={`w-full flex items-center justify-center gap-3 py-5 rounded-[20px] font-black text-lg transition-all duration-300 ${
                    !file || isUploading
                      ? "bg-[#f8f9fa] text-[#959597] border border-[#959597]/20 cursor-not-allowed"
                      : "bg-[#ed1e28] hover:bg-[#b6252a] text-white shadow-[0_10px_30px_-10px_rgba(237,30,40,0.5)] hover:shadow-[0_15px_40px_-10px_rgba(237,30,40,0.6)] hover:-translate-y-1"
                  }`}
                >
                  {isUploading ? (
                    <>
                      <div className="relative w-6 h-6">
                        <div className="absolute inset-0 border-[3px] border-white/20 rounded-full" />
                        <div className="absolute inset-0 border-[3px] border-white rounded-full border-t-transparent animate-spin" />
                      </div>
                      Memproses Transkrip...
                    </>
                  ) : (
                    <>
                      <FileSearch size={22} className={!file ? "opacity-50" : ""} />
                      Upload & Analisis Sekarang
                    </>
                  )}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}