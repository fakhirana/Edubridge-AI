"use client";

import { useState, useEffect } from "react";
import { useAuthStore } from "@/store/authStore";
import { authApi } from "@/services/api";
import { motion, AnimatePresence } from "framer-motion";
import { User, Lock, Save, CheckCircle, AlertCircle, Shield } from "lucide-react";

export default function ProfilePage() {
  const { user, fetchMe } = useAuthStore();
  
  // Profile form state
  const [profileForm, setProfileForm] = useState({
    name: "",
    university: "",
    major: "",
    semester: "",
  });
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [profileMessage, setProfileMessage] = useState({ type: "", text: "" });

  // Password form state
  const [passwordForm, setPasswordForm] = useState({
    current_password: "",
    new_password: "",
    confirm_password: "",
  });
  const [isSavingPassword, setIsSavingPassword] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState({ type: "", text: "" });

  // Init from store
  useEffect(() => {
    if (user) {
      setProfileForm({
        name: user.name || "",
        university: user.university || "",
        major: user.major || "",
        semester: user.semester ? String(user.semester) : "",
      });
    }
  }, [user]);

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingProfile(true);
    setProfileMessage({ type: "", text: "" });

    try {
      await authApi.updateProfile({
        name: profileForm.name,
        university: profileForm.university,
        major: profileForm.major,
        semester: profileForm.semester ? parseInt(profileForm.semester) : undefined,
      });
      await fetchMe(); // Refresh global user object
      setProfileMessage({ type: "success", text: "Profil berhasil diperbarui!" });
    } catch (err: any) {
      setProfileMessage({ 
        type: "error", 
        text: err.response?.data?.detail || "Gagal memperbarui profil." 
      });
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingPassword(true);
    setPasswordMessage({ type: "", text: "" });

    if (passwordForm.new_password !== passwordForm.confirm_password) {
      setPasswordMessage({ type: "error", text: "Konfirmasi password baru tidak cocok!" });
      setIsSavingPassword(false);
      return;
    }

    try {
      await authApi.changePassword({
        current_password: passwordForm.current_password,
        new_password: passwordForm.new_password,
      });
      setPasswordMessage({ type: "success", text: "Password berhasil diubah!" });
      setPasswordForm({ current_password: "", new_password: "", confirm_password: "" });
    } catch (err: any) {
      setPasswordMessage({ 
        type: "error", 
        text: err.response?.data?.detail || "Kredensial salah atau gagal mengubah password." 
      });
    } finally {
      setIsSavingPassword(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 350, damping: 25 } }
  };

  return (
    <div className="max-w-5xl mx-auto pb-12 relative min-h-screen">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#ed1e28]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#000000]/5 rounded-full blur-[100px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-10 relative z-10"
      >
        <h1 className="text-3xl font-black text-[#000000] tracking-tight">Pengaturan Akun <span className="text-[#ed1e28]">.</span></h1>
        <p className="text-[#959597] font-medium mt-2">Disesuaikan dengan identitas profesionalmu.</p>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="space-y-12 relative z-10"
      >
        {/* Profile Section */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <h2 className="text-xl font-black text-[#000000] flex items-center gap-3">
              <div className="w-10 h-10 bg-[#ed1e28]/10 rounded-[12px] flex items-center justify-center border border-[#ed1e28]/20 shadow-sm">
                <User size={20} className="text-[#ed1e28]" />
              </div>
              Data Profil
            </h2>
            <p className="text-sm font-medium text-[#959597] mt-3 leading-relaxed">
              Pastikan informasi institusi dan jurusan tetap update agar analisis karir bisa lebih presisi menyesuaikan latar belakang akademikmu.
            </p>
          </div>

          <div className="lg:col-span-8 bg-white/80 backdrop-blur-xl border border-[#959597]/20 rounded-[32px] p-6 sm:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_15px_40px_-15px_rgba(0,0,0,0.1)] transition-all duration-300 relative overflow-hidden group">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 rounded-full bg-[#ed1e28]/5 blur-2xl group-hover:bg-[#ed1e28]/10 transition-colors duration-500"></div>
            
            <AnimatePresence>
              {profileMessage.text && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className={`mb-8 p-4 rounded-[16px] flex items-center gap-3 text-sm font-bold shadow-sm ${
                    profileMessage.type === "success" 
                      ? "bg-green-50 text-green-700 border border-green-200" 
                      : "bg-red-50 text-red-700 border border-red-200"
                  }`}
                >
                  {profileMessage.type === "success" ? <CheckCircle size={18} className="shrink-0" /> : <AlertCircle size={18} className="shrink-0" />}
                  {profileMessage.text}
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleProfileSubmit} className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2.5">
                  <label className="block text-sm font-bold text-[#55565b]">Alamat Email</label>
                  <input
                    type="email"
                    className="w-full bg-[#f8f9fa] border border-[#959597]/20 px-5 py-4 rounded-[16px] text-sm font-bold text-[#959597] focus:outline-none cursor-not-allowed shadow-inner"
                    value={user?.email || ""}
                    disabled
                  />
                  <p className="text-[11px] font-bold text-[#ed1e28] mt-1 tracking-wider uppercase">Email tidak dapat diubah.</p>
                </div>
                <div className="space-y-2.5">
                  <label className="block text-sm font-bold text-[#000000]">Nama Lengkap</label>
                  <input
                    type="text"
                    className="w-full bg-white border border-[#959597]/30 px-5 py-4 rounded-[16px] text-sm font-bold text-[#000000] focus:outline-none focus:border-[#ed1e28] focus:ring-2 focus:ring-[#ed1e28]/10 transition-all shadow-sm"
                    value={profileForm.name}
                    onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2.5">
                  <label className="block text-sm font-bold text-[#000000]">Universitas</label>
                  <input
                    type="text"
                    className="w-full bg-white border border-[#959597]/30 px-5 py-4 rounded-[16px] text-sm font-bold text-[#000000] focus:outline-none focus:border-[#ed1e28] focus:ring-2 focus:ring-[#ed1e28]/10 transition-all shadow-sm"
                    value={profileForm.university}
                    onChange={(e) => setProfileForm({ ...profileForm, university: e.target.value })}
                  />
                </div>
                <div className="space-y-2.5">
                  <label className="block text-sm font-bold text-[#000000]">Semester Saat Ini</label>
                  <div className="relative">
                    <select
                      className="w-full bg-white border border-[#959597]/30 px-5 py-4 rounded-[16px] text-sm font-bold text-[#000000] focus:outline-none focus:border-[#ed1e28] focus:ring-2 focus:ring-[#ed1e28]/10 transition-all appearance-none cursor-pointer shadow-sm"
                      value={profileForm.semester}
                      onChange={(e) => setProfileForm({ ...profileForm, semester: e.target.value })}
                    >
                      <option value="">Pilih Semester</option>
                      {Array.from({ length: 14 }, (_, i) => i + 1).map((s) => (
                        <option key={s} value={s}>Semester {s}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 relative">
                <label className="block text-sm font-bold text-[#000000]">Program Studi (Jurusan)</label>
                <input
                  type="text"
                  className="w-full bg-white border border-[#959597]/30 px-5 py-4 rounded-[16px] text-sm font-bold text-[#000000] focus:outline-none focus:border-[#ed1e28] focus:ring-2 focus:ring-[#ed1e28]/10 transition-all shadow-sm"
                  value={profileForm.major}
                  onChange={(e) => setProfileForm({ ...profileForm, major: e.target.value })}
                />
              </div>

              <div className="pt-6 flex justify-end">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSavingProfile}
                  className="flex items-center justify-center gap-2 bg-[#000000] hover:bg-[#2b2b36] text-white px-8 py-4 rounded-[20px] font-black transition-colors disabled:opacity-70 shadow-md"
                >
                  {isSavingProfile ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Menyimpan...
                    </>
                  ) : (
                    <>
                      <Save size={18} /> Simpan Perubahan
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="flex items-center gap-4">
          <hr className="flex-1 border-[#959597]/10" />
          <Shield size={24} className="text-[#959597]/30" />
          <hr className="flex-1 border-[#959597]/10" />
        </motion.div>

        {/* Security / Password Section */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <h2 className="text-xl font-black text-[#000000] flex items-center gap-3">
              <div className="w-10 h-10 bg-[#000000]/5 rounded-[12px] flex items-center justify-center border border-[#000000]/10 shadow-sm">
                <Lock size={20} className="text-[#000000]" />
              </div>
              Keamanan Akun
            </h2>
            <p className="text-sm font-medium text-[#959597] mt-3 leading-relaxed">
              Rutin ganti password untuk memastikan akun tetap aman. Gunakan kombinasi password yang kuat.
            </p>
          </div>

          <div className="lg:col-span-8 bg-white/80 backdrop-blur-xl border border-[#959597]/20 rounded-[32px] p-6 sm:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_15px_40px_-15px_rgba(0,0,0,0.1)] transition-all duration-300 relative overflow-hidden group">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 rounded-full bg-black/5 blur-2xl group-hover:bg-black/10 transition-colors duration-500"></div>

            <AnimatePresence>
              {passwordMessage.text && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className={`mb-8 p-4 rounded-[16px] flex items-center gap-3 text-sm font-bold shadow-sm ${
                    passwordMessage.type === "success" 
                      ? "bg-green-50 text-green-700 border border-green-200" 
                      : "bg-red-50 text-red-700 border border-red-200"
                  }`}
                >
                  {passwordMessage.type === "success" ? <CheckCircle size={18} className="shrink-0" /> : <AlertCircle size={18} className="shrink-0" />}
                  {passwordMessage.text}
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handlePasswordSubmit} className="space-y-6 relative z-10">
              <div className="space-y-2.5">
                <label className="block text-sm font-bold text-[#000000]">Password Saat Ini <span className="text-[#ed1e28]">*</span></label>
                <input
                  type="password"
                  className="w-full bg-white border border-[#959597]/30 px-5 py-4 rounded-[16px] text-sm font-bold text-[#000000] focus:outline-none focus:border-[#ed1e28] focus:ring-2 focus:ring-[#ed1e28]/10 transition-all shadow-sm"
                  value={passwordForm.current_password}
                  onChange={(e) => setPasswordForm({ ...passwordForm, current_password: e.target.value })}
                  required
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                 <div className="space-y-2.5">
                  <label className="block text-sm font-bold text-[#000000]">Password Baru <span className="text-[#ed1e28]">*</span></label>
                  <input
                    type="password"
                    className="w-full bg-white border border-[#959597]/30 px-5 py-4 rounded-[16px] text-sm font-bold text-[#000000] focus:outline-none focus:border-[#ed1e28] focus:ring-2 focus:ring-[#ed1e28]/10 transition-all shadow-sm"
                    value={passwordForm.new_password}
                    onChange={(e) => setPasswordForm({ ...passwordForm, new_password: e.target.value })}
                    required
                  />
                </div>
                 <div className="space-y-2.5">
                  <label className="block text-sm font-bold text-[#000000]">Konfirmasi Password <span className="text-[#ed1e28]">*</span></label>
                  <input
                    type="password"
                    className="w-full bg-white border border-[#959597]/30 px-5 py-4 rounded-[16px] text-sm font-bold text-[#000000] focus:outline-none focus:border-[#ed1e28] focus:ring-2 focus:ring-[#ed1e28]/10 transition-all shadow-sm"
                    value={passwordForm.confirm_password}
                    onChange={(e) => setPasswordForm({ ...passwordForm, confirm_password: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="pt-6 flex justify-end">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSavingPassword}
                  className="flex items-center justify-center gap-2 bg-[#ed1e28] hover:bg-[#b6252a] text-white px-8 py-4 rounded-[20px] font-black transition-colors disabled:opacity-70 shadow-[0_10px_30px_-10px_rgba(237,30,40,0.5)]"
                >
                  {isSavingPassword ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Memperbarui...
                    </>
                  ) : (
                    <>
                      <Lock size={18} /> Update Password
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
