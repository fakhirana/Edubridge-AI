"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { useAuthStore } from "@/store/authStore";
import {
  LayoutDashboard,
  Upload,
  BarChart2,
  GitCompare,
  LogOut,
  User,
  Menu,
  Settings,
  FileText,
  ChevronDown,
  X,
  Database,
  Briefcase
} from "lucide-react";

const navGroups = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  {
    label: "Transkrip",
    icon: FileText,
    items: [
      { href: "/upload", label: "Upload Transkrip", icon: Upload },
      { href: "/transcripts", label: "Daftar Transkrip", icon: FileText },
    ]
  },
  {
    label: "Analisis",
    icon: BarChart2,
    items: [
      { href: "/analysis", label: "Analisis Karir", icon: BarChart2 },
      { href: "/compare", label: "Bandingkan Karir", icon: GitCompare },
    ]
  },
  {
    label: "Scraping",
    icon: Database,
    items: [
      { href: "/scraping", label: "Scraping Dashboard", icon: Database },
      { href: "/scraping/jobs", label: "Job Results", icon: Briefcase },
    ]
  }
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, isAuthenticated, fetchMe, logout } = useAuthStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }
    if (!user) fetchMe();
  }, [isAuthenticated]);

  // Close mobile menu when pathname changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col font-sans">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 bg-white border-b border-[#959597]/20 shadow-sm transition-all w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Left section: Logo & Desktop Links */}
            <div className="flex items-center gap-8">
              {/* Logo */}
              <Link href="/dashboard" className="flex items-center shrink-0 group">
                <img 
                  src="/logo.png" 
                  alt="EduBridge Logo" 
                  className="h-[56px] w-auto object-contain transition-transform group-hover:scale-105" 
                />
              </Link>

              {/* Desktop Nav Items */}
              <nav className="hidden xl:flex items-center gap-2 ml-4">
                {navGroups.map((group) => {
                  if (group.items) {
                    const isActive = group.items.some(item => pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href)));
                    return (
                      <div key={group.label} className="relative group/nav">
                        <button
                          className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-[12px] text-[13px] font-bold transition-all duration-200 ${
                            isActive
                              ? "bg-[#ed1e28]/10 text-[#ed1e28]"
                              : "text-[#55565b] hover:bg-[#959597]/10 hover:text-[#b6252a]"
                          }`}
                        >
                          <group.icon size={16} className={isActive ? "text-[#ed1e28]" : "text-[#959597] group-hover/nav:text-[#b6252a]"} />
                          {group.label}
                          <ChevronDown size={14} className={`ml-0.5 transition-transform duration-200 group-hover/nav:rotate-180 ${isActive ? "text-[#ed1e28]" : "text-[#959597]"}`} />
                        </button>
                        
                        <div className="absolute left-0 top-full pt-1 opacity-0 invisible group-hover/nav:opacity-100 group-hover/nav:visible transition-all duration-200 z-50">
                          <div className="bg-white border border-[#959597]/20 rounded-[16px] shadow-lg p-2 min-w-[200px]">
                            {group.items.map(item => {
                              const isSubActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
                              return (
                                <Link
                                  key={item.href}
                                  href={item.href}
                                  className={`flex items-center gap-3 px-3 py-2.5 rounded-[10px] text-[13px] font-bold transition-colors mb-0.5 last:mb-0 ${
                                    isSubActive 
                                      ? "bg-[#ed1e28]/10 text-[#ed1e28]" 
                                      : "text-[#55565b] hover:bg-[#f8f9fa] hover:text-[#000000]"
                                  }`}
                                >
                                  <item.icon size={16} className={isSubActive ? "text-[#ed1e28]" : "text-[#959597]"} />
                                  {item.label}
                                </Link>
                              )
                            })}
                          </div>
                        </div>
                      </div>
                    );
                  }

                  const isActive = pathname === group.href || (group.href !== "/dashboard" && pathname.startsWith(group.href as string));
                  return (
                    <Link
                      key={group.href}
                      href={group.href as string}
                      className={`group flex items-center gap-1.5 px-3.5 py-2.5 rounded-[12px] text-[13px] font-bold transition-all duration-200 ${
                        isActive
                          ? "bg-[#ed1e28]/10 text-[#ed1e28]"
                          : "text-[#55565b] hover:bg-[#959597]/10 hover:text-[#b6252a]"
                      }`}
                    >
                      <group.icon size={16} className={isActive ? "text-[#ed1e28]" : "text-[#959597] group-hover:text-[#b6252a] transition-colors"} />
                      {group.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Right section: Profile & Logout */}
            <div className="hidden lg:flex items-center relative">
              <button 
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                className="flex items-center gap-3 hover:bg-[#f8f9fa] p-1.5 pr-4 rounded-[16px] transition-all border border-transparent hover:border-[#959597]/20"
              >
                <div className="w-10 h-10 bg-[#f8f9fa] lg:bg-white border border-[#959597]/20 rounded-[12px] flex items-center justify-center">
                  <User size={18} className="text-[#55565b]" />
                </div>
                <div className="text-left hidden xl:block">
                  <p className="text-sm font-bold text-[#000000] truncate max-w-[120px]">{user?.name || "Memuat..."}</p>
                  <p className="text-xs font-bold text-[#959597] truncate max-w-[120px]">{user?.major || "Mahasiswa"}</p>
                </div>
              </button>

              {/* Profile Dropdown */}
              {isProfileMenuOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setIsProfileMenuOpen(false)}
                  />
                  <div className="absolute right-0 top-12 mt-2 w-64 bg-white border border-[#959597]/20 rounded-[20px] shadow-lg z-50 overflow-hidden origin-top-right transition-all">
                    <div className="p-5 border-b border-[#959597]/10 bg-[#f8f9fa]">
                      <p className="text-sm font-bold text-[#000000] truncate">{user?.name || "Memuat"}</p>
                      <p className="text-xs font-medium text-[#959597] mt-1 truncate">{user?.email || "Email"}</p>
                      <div className="mt-3 inline-block bg-[#ed1e28]/10 text-[#ed1e28] text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">
                        {user?.major || "Mahasiswa"}
                      </div>
                    </div>
                    <div className="p-2">
                       <Link
                         href="/profile"
                         onClick={() => setIsProfileMenuOpen(false)}
                         className="flex items-center gap-3 w-full text-left px-4 py-3 text-sm font-bold text-[#55565b] hover:bg-[#959597]/10 rounded-[14px] transition-colors mb-1"
                       >
                         <Settings size={16} />
                         Pengaturan Akun
                       </Link>
                       <button
                         onClick={logout}
                         className="flex items-center gap-3 w-full text-left px-4 py-3 text-sm font-bold text-[#ed1e28] hover:bg-[#ed1e28]/10 rounded-[14px] transition-colors"
                       >
                         <LogOut size={16} />
                         Keluar Aplikasi
                       </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex items-center lg:hidden gap-3">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`p-2 rounded-lg transition-colors ${
                  isMobileMenuOpen ? "bg-[#ed1e28]/10 text-[#ed1e28]" : "text-[#55565b] hover:bg-[#f8f9fa]"
                }`}
                aria-label="Toggle navigation menu"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Overlay Menu */}
        <div 
          className={`lg:hidden border-t border-[#959597]/10 bg-white overflow-hidden transition-all duration-300 ease-in-out absolute w-full shadow-lg ${
            isMobileMenuOpen ? "max-h-[500px] opacity-100 border-b border-[#959597]/10" : "max-h-0 opacity-0 border-transparent"
          }`}
        >
          <div className="px-4 py-4 space-y-2 max-h-[400px] overflow-y-auto">
            {navGroups.map((group) => {
              if (group.items) {
                return (
                  <div key={group.label} className="mb-2 bg-[#f8f9fa] rounded-[16px] p-2 border border-[#959597]/10">
                    <p className="px-3 pb-1 pt-1 text-[11px] font-black text-[#959597] uppercase tracking-wider">{group.label}</p>
                    <div className="space-y-1">
                      {group.items.map(item => {
                        const isSubActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-[12px] text-sm font-bold transition-all ${
                              isSubActive 
                                ? "bg-[#ed1e28]/10 text-[#ed1e28]" 
                                : "text-[#55565b] hover:bg-white border border-transparent hover:border-[#959597]/20"
                            }`}
                          >
                            <item.icon size={16} className={isSubActive ? "text-[#ed1e28]" : "text-[#959597]"} />
                            {item.label}
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                )
              }

              const isActive = pathname === group.href || (group.href !== "/dashboard" && pathname.startsWith(group.href as string));
              return (
                <div key={group.href} className="mb-2">
                  <Link
                    href={group.href as string}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3.5 rounded-[12px] text-sm font-bold transition-all ${
                      isActive 
                        ? "bg-[#ed1e28]/10 text-[#ed1e28] border border-[#ed1e28]/20" 
                        : "text-[#55565b] bg-[#f8f9fa] border border-transparent hover:border-[#959597]/20"
                    }`}
                  >
                    <group.icon size={18} className={isActive ? "text-[#ed1e28]" : "text-[#959597]"} />
                    {group.label}
                  </Link>
                </div>
              );
            })}
          </div>
          
          <div className="px-5 py-5 border-t border-[#959597]/10 bg-[#f8f9fa] space-y-5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white border border-[#959597]/20 rounded-[14px] flex items-center justify-center">
                <User size={22} className="text-[#55565b]" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#000000]">{user?.name || "Memuat..."}</p>
                <p className="text-xs font-bold text-[#959597] mt-0.5">{user?.email || "Email memuat.."}</p>
                <p className="text-xs font-bold text-[#959597] mt-0.5">{user?.major || "Mahasiswa"}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Link
                href="/profile"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-bold text-[#55565b] bg-white border border-[#959597]/20 hover:bg-[#959597]/10 rounded-[14px] transition-all shadow-sm"
              >
                <Settings size={18} />
                Pengaturan
              </Link>
              <button
                onClick={logout}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-bold text-[#ed1e28] bg-white border border-[#ed1e28]/20 hover:bg-[#ed1e28]/10 rounded-[14px] transition-all shadow-sm"
              >
                <LogOut size={18} />
                Keluar
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Component Container */}
      <main className="flex-1 w-full flex flex-col relative z-0">
        <div className="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 xl:p-10 py-8 lg:py-10 transition-all">
          {children}
        </div>
      </main>
    </div>
  );
}