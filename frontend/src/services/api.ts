import type { AnalyzeImageResponse } from "../types/analysis";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.trim() || "http://localhost:8000";

export async function analyzeImage(file: File): Promise<AnalyzeImageResponse> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_BASE_URL}/api/analyze-image`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    let message = "Failed to analyze image.";
    try {
      const errorPayload = (await response.json()) as { detail?: string };
      if (errorPayload.detail) {
        message = errorPayload.detail;
      }
    } catch {
      // Keep fallback message when parsing fails.
    }
    throw new Error(message);
  }

  return (await response.json()) as AnalyzeImageResponse;
}
