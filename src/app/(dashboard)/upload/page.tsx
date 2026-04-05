"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { transcriptApi } from "@/services/api";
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

  return (
    <div className="max-w-7xl mx-auto h-full flex flex-col">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-[#000000] tracking-tight">
          Upload Transkrip <span className="text-[#ed1e28]">.</span>
        </h1>
        <p className="text-[#959597] font-medium mt-1">
          Unggah dokumen akademik (KHS) kamu untuk analisis karir cerdas
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 flex-1">
        {/* Left Column - Info & Instructions */}
        <div className="lg:col-span-5 flex flex-col justify-center space-y-8">
          <div className="bg-gradient-to-br from-[#ed1e28] to-[#b6252a] rounded-[24px] p-8 text-white relative overflow-hidden shadow-lg shadow-[#ed1e28]/20">
            {/* Decorative circles */}
            <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-white/10 blur-2xl"></div>
            <div className="absolute bottom-0 left-0 -ml-8 -mb-8 w-24 h-24 rounded-full bg-black/10 blur-xl"></div>
            
            <div className="relative z-10">
              <Sparkles className="w-10 h-10 mb-4 text-white/90" />
              <h2 className="text-2xl font-bold mb-2">Mulai Perjalanan Karirmu</h2>
              <p className="text-white/80 font-medium text-sm leading-relaxed mb-6">
                Sistem AI kami akan mengekstrak matakuliah yang telah kamu ambil, 
                mengidentifikasi keahlian terpendammu, dan mencocokkannya dengan peran profesional di industri.
              </p>
              
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-sm">
                  <div className="p-1.5 rounded-full bg-white/20 mt-0.5">
                    <CheckCircle size={14} className="text-white" />
                  </div>
                  <span className="font-medium text-white/90">Ekstraksi Matakuliah Otomatis</span>
                </li>
                <li className="flex items-start gap-3 text-sm">
                  <div className="p-1.5 rounded-full bg-white/20 mt-0.5">
                    <CheckCircle size={14} className="text-white" />
                  </div>
                  <span className="font-medium text-white/90">Identifikasi Skill dari Transkrip</span>
                </li>
                <li className="flex items-start gap-3 text-sm">
                  <div className="p-1.5 rounded-full bg-white/20 mt-0.5">
                    <CheckCircle size={14} className="text-white" />
                  </div>
                  <span className="font-medium text-white/90">Saran Karir Berbasis AI</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right Column - Upload Zone or Result */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          {result ? (
            <div className="bg-white rounded-[24px] p-8 lg:p-10 shadow-sm border border-[#959597]/20 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center gap-4 mb-8 pb-6 border-b border-[#959597]/10">
                <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center">
                  <CheckCircle className="text-green-500 w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#000000]">
                    Transkrip Berhasil Diproses!
                  </h3>
                  <p className="text-sm font-medium text-[#959597]">{result.message}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-[#f8f9fa] rounded-[16px] p-5 border border-[#959597]/10">
                  <div className="flex items-center gap-3 mb-2">
                    <BookOpen size={18} className="text-[#959597]" />
                    <p className="text-xs font-bold text-[#959597] uppercase tracking-wider">Matakuliah</p>
                  </div>
                  <p className="text-3xl font-black text-[#000000]">
                    {result.courses_parsed}
                  </p>
                </div>
                <div className="bg-[#ed1e28]/5 rounded-[16px] p-5 border border-[#ed1e28]/20">
                  <div className="flex items-center gap-3 mb-2">
                    <Sparkles size={18} className="text-[#ed1e28]" />
                    <p className="text-xs font-bold text-[#ed1e28] uppercase tracking-wider">Skill Ditemukan</p>
                  </div>
                  <p className="text-3xl font-black text-[#b6252a]">
                    {result.skills_identified?.length || 0}
                  </p>
                </div>
              </div>

              {result.skills_identified?.length > 0 && (
                <div className="mb-10">
                  <p className="text-sm font-bold text-[#000000] mb-3">
                    Top Skill Terdeteksi
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {result.skills_identified.map((skill: string) => (
                      <span
                        key={skill}
                        className="bg-[#f8f9fa] border border-[#959597]/20 text-[#55565b] text-xs px-3.5 py-1.5 rounded-full font-bold hover:border-[#ed1e28]/30 transition-colors cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => router.push("/analysis")}
                  className="flex-1 flex items-center justify-center gap-2 bg-[#ed1e28] hover:bg-[#b6252a] text-white py-3.5 px-6 rounded-[16px] font-bold transition-all shadow-md shadow-[#ed1e28]/20"
                >
                  Lanjut ke Analisis Karir
                  <ArrowRight size={18} />
                </button>
                <button
                  onClick={() => {
                    setResult(null);
                    setFile(null);
                  }}
                  className="flex items-center justify-center gap-2 bg-[#f8f9fa] hover:bg-[#959597]/10 text-[#55565b] py-3.5 px-6 rounded-[16px] font-bold transition-all border border-[#959597]/20"
                >
                  Upload Lagi
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-[24px] p-8 shadow-sm border border-[#959597]/20">
              <div
                onDrop={handleDrop}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                className={`border-2 border-dashed rounded-[20px] p-12 lg:p-16 text-center transition-all cursor-pointer mb-6 group ${
                  isDragging
                    ? "border-[#ed1e28] bg-[#ed1e28]/5 scale-[0.99]"
                    : "border-[#959597]/30 hover:border-[#ed1e28]/50 hover:bg-[#f8f9fa]"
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
                  <div className="flex flex-col items-center animate-in zoom-in-95 duration-300">
                    <div className="w-20 h-20 bg-[#ed1e28]/10 rounded-full flex items-center justify-center mb-4">
                      <FileText className="w-10 h-10 text-[#ed1e28]" />
                    </div>
                    <p className="font-bold text-[#000000] text-lg max-w-xs truncate">{file.name}</p>
                    <p className="text-sm font-medium text-[#959597] mt-1">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center">
                    <div className="w-20 h-20 bg-[#f8f9fa] group-hover:bg-[#ed1e28]/10 rounded-full flex items-center justify-center mb-5 transition-colors">
                      <Upload className="w-10 h-10 text-[#959597] group-hover:text-[#ed1e28] transition-colors" />
                    </div>
                    <h3 className="text-xl font-bold text-[#000000] mb-2">
                      Pilih atau Drop Transkrip (PDF)
                    </h3>
                    <p className="text-sm font-medium text-[#959597]">
                      Pastikan ukuran file maksimal <span className="text-[#ed1e28]">10MB</span>
                    </p>
                  </div>
                )}
              </div>

              {error && (
                <div className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-3 rounded-[12px] text-sm font-medium mb-6">
                  <AlertCircle size={18} />
                  {error}
                </div>
              )}

              <button
                onClick={handleUpload}
                disabled={!file || isUploading}
                className={`w-full flex items-center justify-center gap-2 py-4 rounded-[16px] font-bold text-base transition-all ${
                  !file || isUploading
                    ? "bg-[#f8f9fa] text-[#959597] cursor-not-allowed"
                    : "bg-[#ed1e28] hover:bg-[#b6252a] text-white shadow-md shadow-[#ed1e28]/20"
                }`}
              >
                {isUploading ? (
                  <>
                    <span className="w-5 h-5 border-[3px] border-[#959597]/30 border-t-[#959597] rounded-full animate-spin" />
                    Memproses Transkrip...
                  </>
                ) : (
                  <>
                    <FileSearch size={20} className={!file ? "opacity-50" : ""} />
                    Upload & Analisis Sekarang
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}