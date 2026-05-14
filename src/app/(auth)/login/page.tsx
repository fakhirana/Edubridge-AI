"use client";

{/* <style>{`
@keyframes slideInFromRight {
  from { transform: translateX(100%); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}
.slide-in-from-right { animation: slideInFromRight 0.6s ease-out forwards; }
`}</style> */}





import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthStore } from "@/store/authStore";
import { useSearchParams } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dir = searchParams?.get('dir');
  const animationClass = 
    dir === 'from-right' ? 'slide-in-from-right' : 
    dir === 'from-left' ? 'slide-in-from-left' : '';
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
    <>
      {/* CSS Keyframes untuk animasi dari Kanan ke Tengah */}
      <style>{`
        @keyframes slideInFromLeft {
          from { transform: translateX(-100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideInFromRight {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        .slide-in-from-left { animation: slideInFromLeft 0.5s ease-out forwards; }
        .slide-in-from-right { animation: slideInFromRight 0.5s ease-out forwards; }
      `}</style>

      {/* Tambahkan animationClass di div paling luar */}
      <div className={`min-h-screen flex w-full bg-white ${animationClass}`}>
        
        {/* Left Side - Hero Section */}
        <div className="hidden lg:flex w-1/2 relative flex-col justify-center items-center overflow-hidden">
          <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
            <iframe 
              src="https://www.youtube.com/embed/L_S6_MfAWmY?autoplay=1&mute=1&loop=1&playlist=L_S6_MfAWmY&controls=0&showinfo=0&modestbranding=1&disablekb=1&playsinline=1" 
              className="w-[300%] h-[300%] max-w-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{ border: 0 }}
              allow="autoplay; encrypted-media"
              title="Telkom University Video Background"
            />
          </div>
          <div className="absolute inset-0 bg-black/40 z-10 backdrop-blur-[1px]"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10 opacity-80"></div>
          
          <div className="relative z-20 flex flex-col items-center text-center px-16 text-white">
            <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight mb-6 leading-tight drop-shadow-lg">
              Selamat Datang di<br/>Masa Depan Kariermu
            </h1>
            <p className="text-lg lg:text-xl font-medium text-red-50 max-w-md drop-shadow-md">
              Analisis celah kompetensimu secara real-time dan amankan posisi di industri 2026
            </p>
          </div>
        </div>

        {/* Right Side - Form Section */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 sm:p-12 relative overflow-hidden bg-slate-50/50">
          
          <style>{`
            @keyframes blob {
              0% { transform: translate(0px, 0px) scale(1); }
              33% { transform: translate(30px, -50px) scale(1.1); }
              66% { transform: translate(-20px, 20px) scale(0.9); }
              100% { transform: translate(0px, 0px) scale(1); }
            }
            @keyframes float {
              0%, 100% { transform: translateY(0px) rotate(0deg); }
              50% { transform: translateY(-20px) rotate(10deg); }
            }
            @keyframes float-reverse {
              0%, 100% { transform: translateY(0px) rotate(0deg); }
              50% { transform: translateY(20px) rotate(-10deg); }
            }
            .animate-blob { animation: blob 7s infinite; }
            .animate-float { animation: float 6s ease-in-out infinite; }
            .animate-float-reverse { animation: float-reverse 8s ease-in-out infinite; }
            .animation-delay-2000 { animation-delay: 2s; }
            .animation-delay-4000 { animation-delay: 4s; }
          `}</style>
          
          <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
            <div className="absolute -top-[10%] -left-[10%] w-[60%] h-[60%] rounded-full bg-gradient-to-br from-[#ed1e28]/20 to-[#b6252a]/10 blur-3xl animate-blob"></div>
            <div className="absolute top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-gradient-to-tl from-[#959597]/20 to-[#55565b]/10 blur-3xl animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-[10%] left-[10%] w-[70%] h-[70%] rounded-full bg-gradient-to-tr from-[#ed1e28]/15 to-[#b6252a]/20 blur-3xl animate-blob animation-delay-4000"></div>
            
            <div className="absolute top-[15%] right-[20%] w-16 h-16 rounded-2xl bg-gradient-to-br from-[#ed1e28]/30 to-white/10 border border-white/50 shadow-[0_8px_32px_rgba(237,30,40,0.1)] backdrop-blur-md animate-float hidden md:block"></div>
            <div className="absolute bottom-[25%] left-[15%] w-24 h-24 rounded-full bg-gradient-to-tr from-[#b6252a]/20 to-white/10 border border-white/50 shadow-[0_8px_32px_rgba(182,37,42,0.1)] backdrop-blur-md animate-float-reverse"></div>
            <div className="absolute top-[45%] left-[10%] w-12 h-12 rotate-45 rounded-xl bg-gradient-to-tl from-[#959597]/30 to-white/10 border border-white/50 shadow-[0_8px_32px_rgba(149,149,151,0.1)] backdrop-blur-md animate-float animation-delay-2000"></div>
            <div className="absolute bottom-[15%] right-[15%] w-20 h-20 rounded-3xl bg-gradient-to-br from-[#ed1e28]/25 to-[#b6252a]/10 border border-white/50 shadow-[0_8px_32px_rgba(237,30,40,0.1)] backdrop-blur-md animate-float-reverse animation-delay-4000"></div>
          </div>

          <div className="w-full max-w-[420px] relative z-10 bg-white/60 backdrop-blur-2xl p-8 sm:p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/80">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-black text-slate-900 mb-2">Selamat Datang</h2>
              <p className="text-slate-500 text-sm">
                Masuk untuk melihat update tren karir hari ini
              </p>
            </div>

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

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Email
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  </span>
                  <input
                    type="email"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-red-500 focus:ring-4 focus:ring-red-500/10 transition-all outline-none text-slate-700 bg-slate-50/50 focus:bg-white"
                    placeholder="Email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block text-sm font-semibold text-slate-700">
                    Password
                  </label>
                  <Link href="#" className="text-xs font-semibold text-slate-500 hover:text-red-600 transition-colors">
                    Lupa Password?
                  </Link>
                </div>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                  </span>
                  <input
                    type="password"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-red-500 focus:ring-4 focus:ring-red-500/10 transition-all outline-none text-slate-700 bg-slate-50/50 focus:bg-white"
                    placeholder="Password"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 bg-gradient-to-r from-[#E30613] to-red-500 text-white font-bold rounded-xl shadow-[0_8px_20px_-6px_rgba(227,6,19,0.5)] hover:shadow-[0_12px_25px_-6px_rgba(227,6,19,0.6)] hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-70 disabled:transform-none"
              >
                {isLoading ? "Memproses..." : "Masuk"}
              </button>
            </form>

            <p className="text-center text-sm font-medium text-slate-500 mt-8">
              Belum Punya Akun?{" "}
              {/* Ini penting: Parameter dir=from-left agar file register tahu harus beranimasi ke kanan */}
              <Link
                href="/register?dir=from-left"
                className="text-slate-900 font-bold hover:text-[#E30613] transition-colors"
              >
                Daftar Sekarang
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}