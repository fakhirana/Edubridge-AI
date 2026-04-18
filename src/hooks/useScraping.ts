import { useState, useEffect, useCallback } from "react";
import { scrapingService } from "../services/scrapingService";

export const useScrapingStatus = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<any>(null);

  const fetchStatus = useCallback(async () => {
    setLoading(true);
    try {
      const response = await scrapingService.getStatus();
      setData(response.data.data);
      setError(null);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStatus();
  }, [fetchStatus]);

  return { data, loading, error, refetch: fetchStatus };
};

export const useScrapingLogs = (limit: number = 20, autoRefresh: boolean = false) => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<any>(null);

  const fetchLogs = useCallback(async (isSilent = false) => {
    if (!isSilent) setLoading(true);
    try {
      const response = await scrapingService.getLogs(limit);
      setData(response.data.data);
      setError(null);
    } catch (err) {
      setError(err);
    } finally {
      if (!isSilent) setLoading(false);
    }
  }, [limit]);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  useEffect(() => {
    if (!autoRefresh || !data?.logs) return;
    const hasRunning = data.logs.some((log: any) => log.status === "running");
    if (hasRunning) {
      const interval = setInterval(() => fetchLogs(true), 10000);
      return () => clearInterval(interval);
    }
  }, [data?.logs, autoRefresh, fetchLogs]);

  return { data, loading, error, refetch: fetchLogs };
};

export const useScrapedJobs = (source?: string, limit: number = 50) => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<any>(null);

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    try {
      const response = await scrapingService.getJobs(source, limit);
      setData(response.data.data);
      setError(null);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [source, limit]);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  return { data, loading, error, refetch: fetchJobs };
};

export const useMarketInsights = (jobRoleId?: string) => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<any>(null);

  const fetchInsights = useCallback(async () => {
    if (!jobRoleId) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const response = await scrapingService.getInsights(jobRoleId);
      setData(response.data.data);
      setError(null);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [jobRoleId]);

  useEffect(() => {
    fetchInsights();
  }, [fetchInsights]);

  return { data, loading, error, refetch: fetchInsights };
};
