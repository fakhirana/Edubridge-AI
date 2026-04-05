"use client";

import { useState, useEffect } from "react";
import { useAuthStore } from "@/store/authStore";
import { authApi } from "@/services/api";
import { User, Lock, Save, CheckCircle, AlertCircle } from "lucide-react";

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

  return (
    <div className="max-w-5xl mx-auto pb-12">
      <div className="mb-10">
        <h1 className="text-3xl font-black text-[#000000]">Pengaturan Akun</h1>
        <p className="text-[#959597] font-medium mt-2">Disesuaikan dengan identitas profesionalmu.</p>
      </div>

      <div className="space-y-12">
        {/* Profile Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <h2 className="text-lg font-bold text-[#000000] flex items-center gap-2">
              <User size={20} className="text-[#ed1e28]" />
              Data Profil
            </h2>
            <p className="text-sm font-medium text-[#959597] mt-2 leading-relaxed">
              Pastikan informasi institusi dan jurusan tetap update agar analisis karir bisa lebih presisi menyesuaikan latar belakang akademikmu.
            </p>
          </div>

          <div className="lg:col-span-8 bg-white border border-[#959597]/20 rounded-[24px] p-6 sm:p-8 shadow-sm">
            {profileMessage.text && (
              <div className={`mb-6 p-4 rounded-[16px] flex items-center gap-3 text-sm font-bold ${
                profileMessage.type === "success" 
                  ? "bg-green-50 text-green-700 border border-green-200" 
                  : "bg-red-50 text-red-700 border border-red-200"
              }`}>
                {profileMessage.type === "success" ? <CheckCircle size={18} className="shrink-0" /> : <AlertCircle size={18} className="shrink-0" />}
                {profileMessage.text}
              </div>
            )}

            <form onSubmit={handleProfileSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-[#55565b]">Alamat Email</label>
                  <input
                    type="email"
                    className="w-full bg-[#f8f9fa] border border-[#959597]/20 px-4 py-3 rounded-[12px] text-sm font-medium text-[#959597] focus:outline-none cursor-not-allowed"
                    value={user?.email || ""}
                    disabled
                  />
                  <p className="text-[11px] font-bold text-[#959597]">Email tidak dapat diubah setelah terdaftar.</p>
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-[#000000]">Nama Lengkap</label>
                  <input
                    type="text"
                    className="w-full bg-white border border-[#959597]/30 px-4 py-3 rounded-[12px] text-sm font-medium text-[#000000] focus:outline-none focus:border-[#ed1e28] focus:ring-1 focus:ring-[#ed1e28] transition-all"
                    value={profileForm.name}
                    onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-[#000000]">Universitas</label>
                  <input
                    type="text"
                    className="w-full bg-white border border-[#959597]/30 px-4 py-3 rounded-[12px] text-sm font-medium text-[#000000] focus:outline-none focus:border-[#ed1e28] focus:ring-1 focus:ring-[#ed1e28] transition-all"
                    value={profileForm.university}
                    onChange={(e) => setProfileForm({ ...profileForm, university: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-[#000000]">Semester Saat Ini</label>
                  <div className="relative">
                    <select
                      className="w-full bg-white border border-[#959597]/30 px-4 py-3 rounded-[12px] text-sm font-medium text-[#000000] focus:outline-none focus:border-[#ed1e28] focus:ring-1 focus:ring-[#ed1e28] transition-all appearance-none cursor-pointer"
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

              <div className="space-y-2 relative">
                <label className="block text-sm font-bold text-[#000000]">Program Studi (Jurusan)</label>
                <input
                  type="text"
                  className="w-full bg-white border border-[#959597]/30 px-4 py-3 rounded-[12px] text-sm font-medium text-[#000000] focus:outline-none focus:border-[#ed1e28] focus:ring-1 focus:ring-[#ed1e28] transition-all"
                  value={profileForm.major}
                  onChange={(e) => setProfileForm({ ...profileForm, major: e.target.value })}
                />
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  disabled={isSavingProfile}
                  className="flex items-center gap-2 bg-[#000000] hover:bg-[#2b2b36] text-white px-6 py-3 rounded-[14px] font-bold transition-all disabled:opacity-70 shadow-md"
                >
                  {isSavingProfile ? (
                     "Menyimpan..."
                  ) : (
                    <>
                      <Save size={18} /> Simpan Perubahan
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        <hr className="border-[#959597]/10" />

        {/* Security / Password Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <h2 className="text-lg font-bold text-[#000000] flex items-center gap-2">
              <Lock size={20} className="text-[#ed1e28]" />
              Keamanan Akun
            </h2>
            <p className="text-sm font-medium text-[#959597] mt-2 leading-relaxed">
              Rutin ganti password untuk memastikan akun tetap aman. Gunakan kombinasi password yang kuat.
            </p>
          </div>

          <div className="lg:col-span-8 bg-white border border-[#959597]/20 rounded-[24px] p-6 sm:p-8 shadow-sm">
             {passwordMessage.text && (
              <div className={`mb-6 p-4 rounded-[16px] flex items-center gap-3 text-sm font-bold ${
                passwordMessage.type === "success" 
                  ? "bg-green-50 text-green-700 border border-green-200" 
                  : "bg-red-50 text-red-700 border border-red-200"
              }`}>
                {passwordMessage.type === "success" ? <CheckCircle size={18} className="shrink-0" /> : <AlertCircle size={18} className="shrink-0" />}
                {passwordMessage.text}
              </div>
            )}

            <form onSubmit={handlePasswordSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="block text-sm font-bold text-[#000000]">Password Saat Ini *</label>
                <input
                  type="password"
                  className="w-full bg-white border border-[#959597]/30 px-4 py-3 rounded-[12px] text-sm font-medium text-[#000000] focus:outline-none focus:border-[#ed1e28] focus:ring-1 focus:ring-[#ed1e28] transition-all"
                  value={passwordForm.current_password}
                  onChange={(e) => setPasswordForm({ ...passwordForm, current_password: e.target.value })}
                  required
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                 <div className="space-y-2">
                  <label className="block text-sm font-bold text-[#000000]">Password Baru *</label>
                  <input
                    type="password"
                    className="w-full bg-white border border-[#959597]/30 px-4 py-3 rounded-[12px] text-sm font-medium text-[#000000] focus:outline-none focus:border-[#ed1e28] focus:ring-1 focus:ring-[#ed1e28] transition-all"
                    value={passwordForm.new_password}
                    onChange={(e) => setPasswordForm({ ...passwordForm, new_password: e.target.value })}
                    required
                  />
                </div>
                 <div className="space-y-2">
                  <label className="block text-sm font-bold text-[#000000]">Konfirmasi Password Baru *</label>
                  <input
                    type="password"
                    className="w-full bg-white border border-[#959597]/30 px-4 py-3 rounded-[12px] text-sm font-medium text-[#000000] focus:outline-none focus:border-[#ed1e28] focus:ring-1 focus:ring-[#ed1e28] transition-all"
                    value={passwordForm.confirm_password}
                    onChange={(e) => setPasswordForm({ ...passwordForm, confirm_password: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  disabled={isSavingPassword}
                  className="flex items-center gap-2 bg-[#000000] hover:bg-[#2b2b36] text-white px-6 py-3 rounded-[14px] font-bold transition-all disabled:opacity-70 shadow-md"
                >
                  {isSavingPassword ? (
                     "Menyimpan..."
                  ) : (
                    <>
                      <Save size={18} /> Update Password
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
