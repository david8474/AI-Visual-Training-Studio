import type { AnnotationDraft } from "../types/annotation";

type AnnotationEditorProps = {
  annotations: AnnotationDraft[];
  imageWidth: number;
  imageHeight: number;
  onAdd: () => void;
  onDelete: (id: string) => void;
  onChange: (annotation: AnnotationDraft) => void;
};

const inputClass =
  "w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-slate-100 outline-none focus:border-blue-500";

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function AnnotationEditor({
  annotations,
  imageWidth,
  imageHeight,
  onAdd,
  onDelete,
  onChange,
}: AnnotationEditorProps) {
  const updateField = (
    annotation: AnnotationDraft,
    field: "label" | "confidence" | "x" | "y" | "w" | "h",
    rawValue: string,
  ) => {
    if (field === "label") {
      onChange({ ...annotation, label: rawValue });
      return;
    }

    const parsed = Number(rawValue);
    if (Number.isNaN(parsed)) {
      return;
    }

    const [x, y, w, h] = annotation.bbox;
    let nextX = x;
    let nextY = y;
    let nextW = w;
    let nextH = h;
    let nextConfidence = annotation.confidence;

    if (field === "confidence") {
      nextConfidence = clamp(parsed, 0, 1);
    } else if (field === "x") {
      nextX = clamp(parsed, 0, Math.max(0, imageWidth - 1));
      nextW = clamp(nextW, 1, Math.max(1, imageWidth - nextX));
    } else if (field === "y") {
      nextY = clamp(parsed, 0, Math.max(0, imageHeight - 1));
      nextH = clamp(nextH, 1, Math.max(1, imageHeight - nextY));
    } else if (field === "w") {
      nextW = clamp(parsed, 1, Math.max(1, imageWidth - nextX));
    } else if (field === "h") {
      nextH = clamp(parsed, 1, Math.max(1, imageHeight - nextY));
    }

    onChange({
      ...annotation,
      confidence: Number(nextConfidence.toFixed(2)),
      bbox: [
        Math.round(nextX),
        Math.round(nextY),
        Math.round(nextW),
        Math.round(nextH),
      ],
    });
  };

  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900 p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
          Annotation Workflow
        </h2>
        <button
          type="button"
          onClick={onAdd}
          className="rounded-md bg-blue-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-blue-500"
        >
          Add Label
        </button>
      </div>

      {annotations.length === 0 ? (
        <p className="text-xs text-slate-500">
          Run AI analysis or add labels manually to begin annotation.
        </p>
      ) : (
        <div className="space-y-3">
          {annotations.map((annotation) => (
            <article
              key={annotation.id}
              className="rounded-lg border border-slate-800 bg-slate-950/70 p-3"
            >
              <div className="mb-2 flex items-center gap-2">
                <input
                  value={annotation.label}
                  onChange={(event) =>
                    updateField(annotation, "label", event.target.value)
                  }
                  className={`${inputClass} flex-1`}
                />
                <button
                  type="button"
                  onClick={() => onDelete(annotation.id)}
                  className="rounded-md border border-red-500/50 px-2 py-1 text-xs text-red-300 transition hover:bg-red-500/10"
                >
                  Delete
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
                <label className="text-xs text-slate-400">
                  <span className="mb-1 block">X</span>
                  <input
                    type="number"
                    className={inputClass}
                    value={annotation.bbox[0]}
                    onChange={(event) => updateField(annotation, "x", event.target.value)}
                  />
                </label>
                <label className="text-xs text-slate-400">
                  <span className="mb-1 block">Y</span>
                  <input
                    type="number"
                    className={inputClass}
                    value={annotation.bbox[1]}
                    onChange={(event) => updateField(annotation, "y", event.target.value)}
                  />
                </label>
                <label className="text-xs text-slate-400">
                  <span className="mb-1 block">Width</span>
                  <input
                    type="number"
                    className={inputClass}
                    value={annotation.bbox[2]}
                    onChange={(event) => updateField(annotation, "w", event.target.value)}
                  />
                </label>
                <label className="text-xs text-slate-400">
                  <span className="mb-1 block">Height</span>
                  <input
                    type="number"
                    className={inputClass}
                    value={annotation.bbox[3]}
                    onChange={(event) => updateField(annotation, "h", event.target.value)}
                  />
                </label>
                <label className="text-xs text-slate-400">
                  <span className="mb-1 block">Confidence</span>
                  <input
                    type="number"
                    step="0.01"
                    min={0}
                    max={1}
                    className={inputClass}
                    value={annotation.confidence}
                    onChange={(event) =>
                      updateField(annotation, "confidence", event.target.value)
                    }
                  />
                </label>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
