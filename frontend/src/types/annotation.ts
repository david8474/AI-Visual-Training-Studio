import type { BoundingBox } from "./analysis";

export type AnnotationSource = "model" | "manual";

export type AnnotationDraft = {
  id: string;
  label: string;
  confidence: number;
  bbox: BoundingBox;
  source: AnnotationSource;
};

export type AnnotationExportPayload = {
  dataset: string;
  image: {
    filename: string;
    width: number;
    height: number;
  };
  exported_at: string;
  annotations: Array<{
    id: string;
    label: string;
    confidence: number | null;
    bbox: BoundingBox;
    source: AnnotationSource;
  }>;
};
