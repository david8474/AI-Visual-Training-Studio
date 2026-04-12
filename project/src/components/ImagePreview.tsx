import React, { useRef, useState } from 'react';
import { Detection, FilterType } from '../types';

interface ImagePreviewProps {
  imageSrc: string | null;
  detections: Detection[];
  filter: FilterType;
}

function getFilterStyle(filter: FilterType): string {
  switch (filter) {
    case 'grayscale': return 'grayscale(100%)';
    case 'blur': return 'blur(3px)';
    case 'edge': return 'contrast(200%) brightness(0.8) saturate(0)';
    default: return 'none';
  }
}

export default function ImagePreview({ imageSrc, detections, filter }: ImagePreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [imgError, setImgError] = useState(false);

  if (!imageSrc) {
    return (
      <div className="w-full aspect-video bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center text-gray-400">
        <svg className="w-12 h-12 mb-3 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <p className="text-sm font-medium">No image loaded</p>
        <p className="text-xs mt-1">Upload an image or use the demo</p>
      </div>
    );
  }

  if (imgError) {
    return (
      <div className="w-full aspect-video bg-gray-100 border-2 border-dashed border-gray-200 rounded-lg flex flex-col items-center justify-center text-gray-400">
        <svg className="w-12 h-12 mb-3 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
        </svg>
        <p className="text-sm font-medium text-gray-500">Demo image not found</p>
        <p className="text-xs mt-1 text-gray-400">Place <code className="bg-gray-200 px-1 rounded">sample1.jpg</code> in the <code className="bg-gray-200 px-1 rounded">public/</code> folder</p>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative w-full rounded-lg overflow-hidden bg-gray-900 shadow-md min-h-48">
      <img
        src={imageSrc}
        alt="Preview"
        className="w-full h-auto block"
        style={{ filter: getFilterStyle(filter) }}
        draggable={false}
        onError={() => setImgError(true)}
      />
      {detections.map((det, i) => (
        <div
          key={i}
          className="absolute pointer-events-none"
          style={{
            left: `${det.bbox.x * 100}%`,
            top: `${det.bbox.y * 100}%`,
            width: `${det.bbox.width * 100}%`,
            height: `${det.bbox.height * 100}%`,
            border: `2px solid ${det.color}`,
            boxSizing: 'border-box',
          }}
        >
          <span
            className="absolute top-0 left-0 text-white text-xs font-semibold px-1 py-0.5 leading-none"
            style={{
              backgroundColor: det.color,
              transform: 'translateY(-100%)',
              whiteSpace: 'nowrap',
            }}
          >
            {det.label} {Math.round(det.confidence * 100)}%
          </span>
        </div>
      ))}
    </div>
  );
}
