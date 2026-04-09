import type { AnalyzeImageResponse, DetectionObject } from "../types/analysis";
import type { AnnotationExportPayload } from "../types/annotation";
import { downloadJson } from "../utils/download";

type ResultsPanelProps = {
  detections: DetectionObject[];
  sceneDescription: string;
  rawAnalysis: AnalyzeImageResponse | null;
  annotationExport: AnnotationExportPayload | null;
  selectedFilename?: string;
};

export function ResultsPanel({
  detections,
  sceneDescription,
  rawAnalysis,
  annotationExport,
  selectedFilename,
}: ResultsPanelProps) {
  const rawJson = rawAnalysis ? JSON.stringify(rawAnalysis, null, 2) : "";

  const handleDownload = () => {
    if (!annotationExport) {
      return;
    }
    const baseName = (selectedFilename || "annotations").replace(/\.[^/.]+$/, "");
    downloadJson(`${baseName}-annotation-export.json`, annotationExport);
  };

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900 p-4 shadow-lg">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
          Results Panel
        </h2>
        <button
          type="button"
          onClick={handleDownload}
          disabled={!annotationExport}
          className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
        >
          Download JSON
        </button>
      </div>

      <div className="space-y-4">
        <article className="rounded-lg border border-slate-800 bg-slate-950 p-3">
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Detected Objects
          </h3>
          {detections.length === 0 ? (
            <p className="text-sm text-slate-500">No detections yet.</p>
          ) : (
            <ul className="space-y-2 text-sm text-slate-200">
              {detections.map((object, index) => (
                <li
                  key={`${object.label}-${index}`}
                  className="flex items-center justify-between rounded border border-slate-800 px-2 py-1"
                >
                  <span>{object.label}</span>
                  <span className="text-blue-300">{(object.confidence * 100).toFixed(1)}%</span>
                </li>
              ))}
            </ul>
          )}
        </article>

        <article className="rounded-lg border border-slate-800 bg-slate-950 p-3">
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Scene Description
          </h3>
          <p className="text-sm text-slate-200">{sceneDescription}</p>
        </article>

        <article className="rounded-lg border border-slate-800 bg-slate-950 p-3">
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Raw JSON Output
          </h3>
          <pre className="max-h-56 overflow-auto text-xs text-slate-300">
            {rawJson || "Run analysis to view raw output."}
          </pre>
        </article>
      </div>
    </section>
  );
}
