export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Detection {
  label: string;
  confidence: number;
  bbox: BoundingBox;
  color: string;
}

export interface AnalysisResult {
  detections: Detection[];
  sceneDescription: string;
  processingTime: number;
  modelVersion: string;
}

export type FilterType = 'none' | 'grayscale' | 'blur' | 'edge';
