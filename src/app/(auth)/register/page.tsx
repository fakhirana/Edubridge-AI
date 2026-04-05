"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authApi } from "@/services/api";
import { UserPlus } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    university: "",
    major: "",
    semester: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);
    setIsLoading(true);

    try {
      await authApi.register({
        ...form,
        semester: form.semester ? parseInt(form.semester) : undefined,
      });
      setSuccess(true);
      setTimeout(() => {
        router.push("/login?registered=true");
      }, 1500);
    } catch (err: any) {
      setError(
        err.response?.data?.detail || "Registrasi gagal. Silakan coba lagi."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 py-12 bg-[#f8f9fa] overflow-hidden">
      {/* Subtle grid background */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
      
      <div className="w-full max-w-[540px] relative z-10">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <img src="/logo.png" alt="EduBridge Logo" className="h-32 w-auto object-contain drop-shadow-sm" />
          </div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 mb-2">Buat Akun</h1>
          <p className="text-slate-500 text-sm font-medium">
            Lengkapi data diri Anda untuk memulai perjalanan karir.
          </p>
        </div>

        <div className="bento-card !p-8 sm:!p-10">
          {error && (
            <div className="bg-red-50/80 backdrop-blur border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm mb-6 flex items-center gap-2 shadow-sm">
              <span className="shrink-0 text-lg">⚠️</span>
              <p className="font-medium">{error}</p>
            </div>
          )}
          {success && (
            <div className="bg-green-50/80 backdrop-blur border border-green-200 text-green-700 rounded-xl px-4 py-3 text-sm mb-6 flex items-center gap-2 shadow-sm">
              <span className="shrink-0 text-lg">✅</span>
              <p className="font-medium">Pendaftaran berhasil! Mengalihkan ke halaman login...</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-700">Nama Lengkap *</label>
              <input
                type="text"
                className="input-field"
                placeholder="John Doe"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-700">Email *</label>
              <input
                type="email"
                className="input-field"
                placeholder="john@universitas.ac.id"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-700">Password *</label>
              <input
                type="password"
                className="input-field"
                placeholder="Minimal 8 karakter"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-slate-700">Universitas</label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="Telkom University"
                  value={form.university}
                  onChange={(e) => setForm({ ...form, university: e.target.value })}
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-slate-700">Semester</label>
                <div className="relative">
                  <select
                    className="input-field cursor-pointer appearance-none w-full"
                    value={form.semester}
                    onChange={(e) => setForm({ ...form, semester: e.target.value })}
                  >
                    <option value="">Pilih Semester</option>
                    {Array.from({ length: 14 }, (_, i) => i + 1).map((s) => (
                      <option key={s} value={s}>Semester {s}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-700">Program Studi</label>
              <input
                type="text"
                className="input-field"
                placeholder="S1 Sistem Informasi"
                value={form.major}
                onChange={(e) => setForm({ ...form, major: e.target.value })}
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full group mt-4 py-3"
            >
              {isLoading ? (
                "Membuat akun..."
              ) : (
                <>
                  Daftar Sekarang <UserPlus className="ml-2 w-4 h-4 group-hover:scale-110 transition-transform" />
                </>
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-sm font-bold text-slate-400 mt-8">
          Sudah memiliki akun?{" "}
          <Link
            href="/login"
            className="text-slate-900 font-extrabold hover:underline underline-offset-4 decoration-2 decoration-slate-900 transition-all"
          >
            Masuk di sini
          </Link>
        </p>
      </div>
    </div>
  );
}