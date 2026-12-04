import { useCallback, useEffect, useState } from "react";
import axios, { type AxiosRequestConfig } from "axios";
import apiClient from "@/services/apiClient";

interface DataState<T> { data: T[]; loading: boolean; error: string | null }

function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (error.code === "ECONNABORTED") return "The game catalogue took too long to respond. Please try again.";
    if (error.response?.status === 429) return "The game catalogue is receiving too many requests. Wait a moment and retry.";
    return error.response?.data?.message || error.message || "Unable to load games.";
  }
  return error instanceof Error ? error.message : "An unexpected error occurred.";
}

export default function useData<T>(endpoint: string, requestConfig?: AxiosRequestConfig) {
  const [state, setState] = useState<DataState<T>>({ data: [], loading: true, error: null });
  const [requestVersion, setRequestVersion] = useState(0);
  const refetch = useCallback(() => setRequestVersion((version) => version + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setState((current) => ({ ...current, loading: true, error: null }));
      try {
        const response = await apiClient.get<T[] | { results: T[] }>(endpoint, {
          ...requestConfig,
          signal: controller.signal,
        });
        const payload: T[] = Array.isArray(response.data)
          ? response.data
          : (response.data as { results: T[] }).results;
        if (!Array.isArray(payload)) throw new Error("The game service returned an unexpected response.");
        const normalized = payload.map((entry) => {
          const item = entry as Record<string, unknown>;
          return {
            ...item,
            name: item.name ?? item.title,
            background_image: item.background_image ?? item.thumbnail,
          } as T;
        });
        setState({ data: normalized, loading: false, error: null });
      } catch (error) {
        if (controller.signal.aborted) return;
        setState((current) => ({ ...current, loading: false, error: getErrorMessage(error) }));
      }
    }
    void load();
    return () => controller.abort();
  }, [endpoint, requestConfig, requestVersion]);

  return { ...state, refetch };
}
