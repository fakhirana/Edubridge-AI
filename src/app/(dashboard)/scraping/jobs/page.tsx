"use client";

import React, { useState } from "react";
import { useScrapedJobs } from "@/hooks/useScraping";
import { JobsTable } from "@/components/scraping/JobsTable";
import Link from "next/link";
import { ArrowLeft, Database, Search } from "lucide-react";
import { motion } from "framer-motion";

export default function ScrapingJobsPage() {
  const [sourceFilter, setSourceFilter] = useState<string>("");

  const { data, loading, refetch } = useScrapedJobs(
    sourceFilter === "all" ? "" : sourceFilter
  );

  return (
    <div className="space-y-6 h-[calc(100vh-6rem)] flex flex-col relative">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#ed1e28]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#000000]/5 rounded-full blur-[100px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shrink-0 relative z-10"
      >
        <div>
          <Link
            href="/scraping"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#55565b] hover:text-[#ed1e28] mb-4 transition-colors group bg-white/50 backdrop-blur-sm px-3 py-1.5 rounded-full border border-[#959597]/10"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Kembali ke Dashboard Scraping
          </Link>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-[#ed1e28]/10 rounded-[12px] flex items-center justify-center border border-[#ed1e28]/20 shadow-sm">
              <Database size={20} className="text-[#ed1e28]" />
            </div>
            <h1 className="text-3xl font-black text-[#000000] tracking-tight">
              Data Pekerjaan Scraping
            </h1>
          </div>
          <p className="text-[#959597] font-medium mt-1">
            Melihat direktori job roles dan detail pekerjaan dalam format tabel.
          </p>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex-1 overflow-hidden relative z-10 bg-white/80 backdrop-blur-xl border border-[#959597]/20 rounded-[32px] p-2 shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
      >
        <JobsTable
          jobs={data?.jobs || []}
          loading={loading}
          onFilterChange={(source) => setSourceFilter(source)}
          onRefresh={refetch}
        />
      </motion.div>
    </div>
  );
}
