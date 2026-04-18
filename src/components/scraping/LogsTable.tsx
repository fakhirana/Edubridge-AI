import React from "react";
import { StatusBadge } from "./StatusBadge";

interface Log {
  id: string;
  source: string;
  status: string;
  jobs_found: number | null;
  jobs_saved: number | null;
  duration_seconds: number | null;
  error: string | null;
  started_at: string;
  finished_at: string | null;
}

interface LogsTableProps {
  logs: Log[];
  loading: boolean;
}

const formatDate = (dateString: string | null) => {
  if (!dateString) return "-";
  return new Date(dateString).toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const LogsTable: React.FC<LogsTableProps> = ({ logs, loading }) => {
  if (loading && logs.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow p-6 w-full animate-pulse">
        <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-10 bg-gray-100 rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow overflow-hidden w-full">
      <div className="p-6 border-b border-gray-100 flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
          Riwayat Scraping
          {loading && (
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ed1e28]/50 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ed1e28]"></span>
            </span>
          )}
        </h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-500 font-medium">
            <tr>
              <th className="px-6 py-3">Source</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Jobs Found</th>
              <th className="px-6 py-3">Duration</th>
              <th className="px-6 py-3">Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {logs.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                  Belum ada riwayat scraping
                </td>
              </tr>
            ) : (
              logs.map((log) => (
                <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900 capitalize">
                    {log.source === "all" ? "Semua Sumber" : log.source}
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={log.status} />
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    {log.jobs_found !== null ? log.jobs_found : "-"}
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    {log.duration_seconds !== null
                      ? `${log.duration_seconds.toFixed(1)}s`
                      : "-"}
                  </td>
                  <td className="px-6 py-4 text-gray-500">
                    <div className="flex flex-col">
                      <span>{formatDate(log.started_at)}</span>
                      {log.error && (
                        <span className="text-xs text-red-500 mt-1 max-w-[200px] truncate" title={log.error}>
                          {log.error}
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
