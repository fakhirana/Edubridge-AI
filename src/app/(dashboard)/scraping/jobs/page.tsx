"use client";

import React, { useState } from "react";
import { useScrapedJobs } from "@/hooks/useScraping";
import { JobsTable } from "@/components/scraping/JobsTable";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ScrapingJobsPage() {
  const [sourceFilter, setSourceFilter] = useState<string>("");

  const { data, loading, refetch } = useScrapedJobs(
    sourceFilter === "all" ? "" : sourceFilter
  );

  return (
    <div className="space-y-6 h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shrink-0">
        <div>
          <Link
            href="/scraping"
            className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 mb-2 transition-colors group"
          >
            <ArrowLeft size={16} className="mr-1 group-hover:-translate-x-1 transition-transform" />
            Kembali ke Dashboard
          </Link>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            Data Pekerjaan Hasil Scraping
          </h1>
          <p className="text-gray-500 mt-1">
            Melihat direktori job roles dan detail pekerjaan dalam format tabel.
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        <JobsTable
          jobs={data?.jobs || []}
          loading={loading}
          onFilterChange={(source) => setSourceFilter(source)}
          onRefresh={refetch}
        />
      </div>
    </div>
  );
}
