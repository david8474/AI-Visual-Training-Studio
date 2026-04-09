import { useState } from "react";

import { analyzeImage } from "../services/api";
import type { AnalyzeImageResponse } from "../types/analysis";

type UseAnalysisState = {
  result: AnalyzeImageResponse | null;
  isLoading: boolean;
  errorMessage: string | null;
  runAnalysis: (file: File) => Promise<AnalyzeImageResponse | null>;
  clearAnalysis: () => void;
};

export function useAnalysis(): UseAnalysisState {
  const [result, setResult] = useState<AnalyzeImageResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const runAnalysis = async (file: File): Promise<AnalyzeImageResponse | null> => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const response = await analyzeImage(file);
      setResult(response);
      return response;
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to analyze image.";
      setErrorMessage(message);
      setResult(null);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const clearAnalysis = (): void => {
    setResult(null);
    setErrorMessage(null);
  };

  return { result, isLoading, errorMessage, runAnalysis, clearAnalysis };
}
