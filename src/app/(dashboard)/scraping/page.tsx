"use client";

import React, { useState } from "react";
import { useScrapingStatus, useScrapingLogs } from "@/hooks/useScraping";
import { StatsCard } from "@/components/scraping/StatsCard";
import { LogsTable } from "@/components/scraping/LogsTable";
import { ScrapingFormModal } from "@/components/scraping/ScrapingFormModal";
import { Briefcase, CheckCircle, Clock, Database, Globe, ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function ScrapingDashboard() {
  const { data: statusData, loading: statusLoading, refetch: refetchStatus } =
    useScrapingStatus();
  const {
    data: logsData,
    loading: logsLoading,
    refetch: refetchLogs,
  } = useScrapingLogs(20, true);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleScrapingSuccess = () => {
    refetchStatus();
    refetchLogs();
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <div className="max-w-7xl mx-auto pb-12 relative min-h-screen">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#ed1e28]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#000000]/5 rounded-full blur-[100px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-10 relative z-10"
      >
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#ed1e28]/20 text-[#ed1e28] text-sm font-black mb-4 shadow-sm uppercase tracking-widest">
              <Globe size={16} />
              <span>Data Crawler</span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-black text-[#000000] tracking-tight">
              Web Scraping <span className="text-[#ed1e28]">Portal</span>
            </h1>
            <p className="text-[#959597] font-medium mt-2 max-w-xl text-lg leading-relaxed">
              Kelola data dan pantau status proses ekstraksi data lowongan kerja secara real-time.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <Link
              href="/scraping/jobs"
              className="flex-1 lg:flex-none inline-flex items-center justify-center gap-2 py-3 px-6 bg-white border border-[#959597]/20 text-[#000000] rounded-[16px] font-bold hover:bg-[#f8f9fa] hover:border-[#959597]/40 transition-all shadow-sm group"
            >
              Lihat Hasil Jobs
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex-1 lg:flex-none inline-flex items-center justify-center gap-2 py-3 px-6 bg-[#ed1e28] text-white rounded-[16px] font-black hover:bg-[#b6252a] transition-all shadow-[0_8px_20px_-8px_rgba(237,30,40,0.6)] hover:shadow-[0_12px_25px_-8px_rgba(237,30,40,0.8)] hover:-translate-y-0.5"
            >
              <Database size={18} />
              Mulai Scraping Baru
            </button>
          </div>
        </div>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="space-y-8 relative z-10"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.div variants={itemVariants} className="h-full">
            <StatsCard
              title="Total Jobs Scraped"
              value={statusLoading ? "..." : statusData?.total_scraped_jobs || 0}
              icon={Briefcase}
              colorClass="bg-blue-50 text-blue-600 border-blue-100"
            />
          </motion.div>
          <motion.div variants={itemVariants} className="h-full">
            <StatsCard
              title="Jobs Processed"
              value={statusLoading ? "..." : statusData?.total_processed || 0}
              icon={CheckCircle}
              colorClass="bg-emerald-50 text-emerald-600 border-emerald-100"
            />
          </motion.div>
          <motion.div variants={itemVariants} className="h-full">
            <StatsCard
              title="Unprocessed Jobs"
              value={statusLoading ? "..." : statusData?.total_unprocessed || 0}
              icon={Clock}
              colorClass="bg-amber-50 text-amber-600 border-amber-100"
            />
          </motion.div>
          <motion.div variants={itemVariants} className="h-full">
            <StatsCard
              title="Last Source"
              value={
                statusLoading
                  ? "..."
                  : statusData?.last_run?.source
                  ? statusData.last_run.source.toUpperCase()
                  : "-"
              }
              icon={Database}
              description={
                statusData?.last_run?.started_at
                  ? new Date(statusData.last_run.started_at).toLocaleDateString()
                  : undefined
              }
              colorClass="bg-[#ed1e28]/10 text-[#ed1e28] border-[#ed1e28]/20"
            />
          </motion.div>
        </div>

        <motion.div variants={itemVariants} className="bg-white/80 backdrop-blur-xl border border-[#959597]/20 rounded-[32px] p-6 lg:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden group">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-black/5 blur-3xl group-hover:bg-black/10 transition-colors duration-500 pointer-events-none" />
          
          <div className="mb-6 relative z-10">
            <h2 className="text-xl font-black text-[#000000]">System Logs</h2>
            <p className="text-sm font-medium text-[#959597] mt-1">Aktivitas scraping terbaru</p>
          </div>
          
          <div className="relative z-10">
            <LogsTable logs={logsData?.logs || []} loading={logsLoading} />
          </div>
        </motion.div>
      </motion.div>

      <ScrapingFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleScrapingSuccess}
      />
    </div>
  );
}
