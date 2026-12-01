import { useEffect, useState } from "react";
import axios, { type AxiosRequestConfig } from "axios";
import apiClient from "@/services/apiClient";

interface FetchResponse<T> { count: number; results: T[] }
interface DataState<T> { data: T[]; loading: boolean; error: string | null }

function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (error.response?.status === 401 || error.response?.status === 403) return "RAWG rejected the API key. Check your VITE_RAWG_API_KEY value.";
    if (error.code === "ECONNABORTED") return "The request timed out. Please try again.";
    return error.response?.data?.error || error.message || "Unable to load games.";
  }
  return error instanceof Error ? error.message : "An unexpected error occurred.";
}

export default function useData<T>(endpoint: string, requestConfig?: AxiosRequestConfig) {
  const [state, setState] = useState<DataState<T>>({ data: [], loading: true, error: null });

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setState((current) => ({ ...current, loading: true, error: null }));
      try {
        if (!import.meta.env.VITE_RAWG_API_KEY) throw new Error("Add your RAWG API key to the .env file as VITE_RAWG_API_KEY to load the game catalogue.");
        const response = await apiClient.get<FetchResponse<T>>(endpoint, {
          ...requestConfig,
          signal: controller.signal,
        });
        if (!Array.isArray(response.data.results)) throw new Error("The RAWG API returned an unexpected response.");
        setState({ data: response.data.results, loading: false, error: null });
      } catch (error) {
        if (controller.signal.aborted) return;
        setState((current) => ({ ...current, loading: false, error: getErrorMessage(error) }));
      }
    }
    void load();
    return () => controller.abort();
  }, [endpoint, requestConfig]);

  return state;
}
