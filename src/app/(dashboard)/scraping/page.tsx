"use client";

import React, { useState } from "react";
import { useScrapingStatus, useScrapingLogs } from "@/hooks/useScraping";
import { StatsCard } from "@/components/scraping/StatsCard";
import { LogsTable } from "@/components/scraping/LogsTable";
import { ScrapingFormModal } from "@/components/scraping/ScrapingFormModal";
import { Briefcase, CheckCircle, Clock, Database } from "lucide-react";
import Link from "next/link";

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

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            Web Scraping Job Portal
          </h1>
          <p className="text-gray-500 mt-1">
            Kelola data dan status proses pengambilan pekerjaan dari portal job.
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/scraping/jobs"
            className="inline-flex items-center justify-center py-2.5 px-4 bg-white border border-gray-300 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-200 transition-colors shadow-sm"
          >
            Lihat Hasil Jobs
          </Link>
          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center justify-center py-2.5 px-4 bg-[#ed1e28] text-white rounded-xl text-sm font-medium hover:bg-[#b6252a] focus:outline-none focus:ring-2 focus:ring-[#ed1e28] focus:ring-offset-2 transition-colors shadow-sm"
          >
            Mulai Scraping Baru
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Jobs Scraped"
          value={statusLoading ? "..." : statusData?.total_scraped_jobs || 0}
          icon={Briefcase}
          colorClass="bg-[#ed1e28]/10 text-[#ed1e28]"
        />
        <StatsCard
          title="Jobs Processed"
          value={statusLoading ? "..." : statusData?.total_processed || 0}
          icon={CheckCircle}
          colorClass="bg-green-100 text-green-600"
        />
        <StatsCard
          title="Unprocessed Jobs"
          value={statusLoading ? "..." : statusData?.total_unprocessed || 0}
          icon={Clock}
          colorClass="bg-orange-100 text-orange-600"
        />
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
          colorClass="bg-purple-100 text-purple-600"
        />
      </div>

      <LogsTable logs={logsData?.logs || []} loading={logsLoading} />

      <ScrapingFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleScrapingSuccess}
      />
    </div>
  );
}
