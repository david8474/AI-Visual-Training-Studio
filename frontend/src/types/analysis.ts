export type BoundingBox = [number, number, number, number];

export interface DetectionObject {
  label: string;
  confidence: number;
  bbox: BoundingBox;
}

export interface ImageMetadata {
  filename: string;
  image_size: [number, number];
  processed_at: string;
}

export interface ProcessedImageOutputs {
  grayscale: string;
  blur: string;
  edge: string;
}

export interface AnalyzeImageResponse {
  objects: DetectionObject[];
  description: string;
  metadata: ImageMetadata;
  processed_images: ProcessedImageOutputs;
}

export interface DatasetImage {
  id: string;
  file: File;
  previewUrl: string;
  filename: string;
  width: number;
  height: number;
  uploadedAt: string;
}
