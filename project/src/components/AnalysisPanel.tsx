import React from 'react';
import { Detection, AnalysisResult } from '../types';

interface AnalysisPanelProps {
  result: AnalysisResult | null;
  isAnalyzing: boolean;
}

function ConfidenceBar({ value }: { value: number }) {
  const pct = Math.round(value * 100);
  return (
    <div className="flex items-center gap-2 mt-1">
      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, backgroundColor: pct >= 90 ? '#16a34a' : pct >= 75 ? '#2563eb' : '#d97706' }}
        />
      </div>
      <span className="text-xs font-semibold text-gray-600 w-8 text-right">{pct}%</span>
    </div>
  );
}

function DetectionItem({ det }: { det: Detection }) {
  return (
    <div className="flex flex-col py-2.5 border-b border-gray-100 last:border-0">
      <div className="flex items-center gap-2">
        <span
          className="w-2.5 h-2.5 rounded-sm flex-shrink-0"
          style={{ backgroundColor: det.color }}
        />
        <span className="text-sm font-medium text-gray-800">{det.label}</span>
      </div>
      <ConfidenceBar value={det.confidence} />
    </div>
  );
}

export default function AnalysisPanel({ result, isAnalyzing }: AnalysisPanelProps) {
  if (isAnalyzing) {
    return (
      <div className="flex flex-col gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            <span className="text-sm text-gray-600 font-medium">Running AI analysis...</span>
          </div>
          <div className="mt-4 space-y-3">
            {[80, 60, 90].map((w, i) => (
              <div key={i} className="animate-pulse">
                <div className="h-3 bg-gray-100 rounded" style={{ width: `${w}%` }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="flex flex-col gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
          <p className="text-sm text-gray-400 text-center py-4">
            Load an image and run analysis to see results.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Scene Description</h3>
        <p className="text-sm text-gray-700 leading-relaxed">{result.sceneDescription}</p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
          Demo Detections ({result.detections.length})
        </h3>
        <div>
          {result.detections.map((det, i) => (
            <DetectionItem key={i} det={det} />
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-3 pt-3 border-t border-gray-100">
          This version uses simulated detection results to demonstrate the full AI workflow.
        </p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Model Info</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-gray-50 rounded p-3">
            <p className="text-xs text-gray-400 mb-1">Processing Time</p>
            <p className="text-sm font-semibold text-gray-800">{result.processingTime}ms</p>
          </div>
          <div className="bg-gray-50 rounded p-3">
            <p className="text-xs text-gray-400 mb-1">Model Version</p>
            <p className="text-sm font-semibold text-gray-800">{result.modelVersion}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
