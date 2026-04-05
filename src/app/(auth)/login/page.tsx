"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthStore } from "@/store/authStore";
import { ArrowRight } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { login, isLoading } = useAuthStore();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);
    try {
      await login(form.email, form.password);
      setSuccess(true);
      setTimeout(() => {
        router.push("/dashboard");
      }, 1000);
    } catch (err: any) {
      setError(
        err.response?.data?.detail || "Login gagal. Periksa email dan password."
      );
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 bg-[#f8f9fa] overflow-hidden">
      {/* Subtle minimalist grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <div className="w-full max-w-[420px] relative z-10">
        {/* Header/Logo section */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <img src="/logo.png" alt="EduBridge Logo" className="h-32 w-auto object-contain drop-shadow-sm" />
          </div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 mb-2">Masuk</h1>
          <p className="text-slate-500 text-sm font-medium">
            Masuk dengan kredensial institusi Anda.
          </p>
        </div>

        {/* Form Container */}
        <div className="bento-card !p-8 sm:!p-10 bg-white relative">
          {error && (
            <div className="bg-red-50/80 backdrop-blur border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm mb-6 flex items-center gap-2 shadow-sm">
              <span className="shrink-0 text-lg">⚠️</span>
              <p className="font-medium">{error}</p>
            </div>
          )}
          {success && (
            <div className="bg-green-50/80 backdrop-blur border border-green-200 text-green-700 rounded-xl px-4 py-3 text-sm mb-6 flex items-center gap-2 shadow-sm">
              <span className="shrink-0 text-lg">✅</span>
              <p className="font-medium">Login berhasil! Mengalihkan...</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-700">
                Alamat Email
              </label>
              <input
                type="email"
                className="input-field"
                placeholder="email@universitas.ac.id"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="block text-sm font-bold text-slate-900">
                  Password
                </label>
                <Link href="#" className="text-xs font-bold text-slate-400 hover:text-slate-900 transition-colors">Lupa sandi?</Link>
              </div>
              <input
                type="password"
                className="input-field"
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full group mt-2"
            >
              {isLoading ? (
                "Verifikasi kredensial..."
              ) : (
                <>
                  Lanjutkan <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>
        </div>
        
        {/* Footer */}
        <p className="text-center text-sm font-bold text-slate-400 mt-8">
          Belum menjadi anggota?{" "}
          <Link
            href="/register"
            className="text-slate-900 font-extrabold hover:underline underline-offset-4 decoration-2 decoration-slate-900 transition-all"
          >
            Daftar sekarang
          </Link>
        </p>
      </div>
    </div>
  );
}