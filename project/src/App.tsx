import React, { useState, useRef, useCallback } from 'react';
import { Upload, Play, Image, ScanLine } from 'lucide-react';
import ImagePreview from './components/ImagePreview';
import AnalysisPanel from './components/AnalysisPanel';
import { AnalysisResult, FilterType } from './types';

const DEMO_RESULT: AnalysisResult = {
  detections: [
    {
      label: 'Person',
      confidence: 0.94,
      bbox: { x: 0.08, y: 0.04, width: 0.28, height: 0.72 },
      color: '#2563eb',
    },
    {
      label: 'Backpack',
      confidence: 0.91,
      bbox: { x: 0.12, y: 0.12, width: 0.18, height: 0.32 },
      color: '#16a34a',
    },
    {
      label: 'Bicycle',
      confidence: 0.89,
      bbox: { x: 0.04, y: 0.44, width: 0.45, height: 0.52 },
      color: '#dc2626',
    },
  ],
  sceneDescription:
    'A person wearing a backpack is riding a bicycle along an urban street.',
  processingTime: 312,
  modelVersion: 'YOLOv8-demo-v1.0',
};

const FILTERS: { label: string; value: FilterType }[] = [
  { label: 'Grayscale', value: 'grayscale' },
  { label: 'Blur', value: 'blur' },
  { label: 'Edge', value: 'edge' },
];

export default function App() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [filter, setFilter] = useState<FilterType>('none');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback((file: File) => {
    const url = URL.createObjectURL(file);
    setImageSrc(url);
    setResult(null);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileChange(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) handleFileChange(file);
  };

  const handleDemoImage = () => {
    setImageSrc('/sample1.jpg');
    setResult(null);
    setFilter('none');
  };

  const handleRunAnalysis = async () => {
    if (!imageSrc) return;
    setIsAnalyzing(true);
    setResult(null);
    await new Promise((r) => setTimeout(r, 1400));
    setIsAnalyzing(false);
    setResult(DEMO_RESULT);
  };

  const toggleFilter = (f: FilterType) => {
    setFilter((prev) => (prev === f ? 'none' : f));
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 bg-blue-600 rounded-lg">
            <ScanLine className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold text-gray-900 leading-tight">
              AI Visual Training Studio
            </h1>
            <p className="text-xs text-gray-400">Demo Mode</p>
          </div>
          <span className="ml-auto inline-flex items-center gap-1.5 px-2.5 py-1 bg-amber-50 border border-amber-200 text-amber-700 text-xs rounded-full font-medium">
            <span className="w-1.5 h-1.5 bg-amber-400 rounded-full" />
            Prototype Mode: Simulated AI Output
          </span>
        </div>
        <div className="border-t border-gray-100 bg-gray-50/60">
          <p className="max-w-6xl mx-auto px-6 py-2 text-xs text-gray-400 tracking-wide">
            AI-powered visual analysis for object detection and scene understanding &mdash; prototype with simulated AI output
          </p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="flex flex-col gap-4">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-gray-700">Image Preview</h2>
                {imageSrc && (
                  <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-0.5 rounded-full">
                    Loaded
                  </span>
                )}
              </div>

              <div
                className={`relative cursor-pointer transition-all ${
                  !imageSrc
                    ? `border-2 border-dashed rounded-lg ${
                        isDragging ? 'border-blue-400 bg-blue-50' : 'border-gray-200'
                      }`
                    : ''
                }`}
                onDrop={handleDrop}
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onClick={() => !imageSrc && fileInputRef.current?.click()}
              >
                <ImagePreview
                  key={imageSrc}
                  imageSrc={imageSrc}
                  detections={result ? result.detections : []}
                  filter={filter}
                />
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleInputChange}
              />

              <p className="text-xs text-gray-400 mt-2 text-center">
                Demo mode: best results with person, backpack, and bicycle scenes.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
              <h2 className="text-sm font-semibold text-gray-700 mb-3">Controls</h2>

              <div className="flex flex-wrap gap-2 mb-4">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Upload Image
                </button>

                <button
                  onClick={handleDemoImage}
                  className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors"
                >
                  <Image className="w-3.5 h-3.5" />
                  Use Demo Image
                </button>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {FILTERS.map((f) => (
                  <button
                    key={f.value}
                    onClick={() => toggleFilter(f.value)}
                    disabled={!imageSrc}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${
                      filter === f.value
                        ? 'bg-gray-800 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <button
                onClick={handleRunAnalysis}
                disabled={!imageSrc || isAnalyzing}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-lg transition-colors shadow-sm"
              >
                {isAnalyzing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    Run Analysis
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
              <h2 className="text-sm font-semibold text-gray-700 mb-4">Analysis Results</h2>
              <AnalysisPanel result={result} isAnalyzing={isAnalyzing} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
