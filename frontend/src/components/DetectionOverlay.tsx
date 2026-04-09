import type { AnnotationDraft } from "../types/annotation";

type DetectionOverlayProps = {
  imageUrl: string;
  imageWidth: number;
  imageHeight: number;
  annotations: AnnotationDraft[];
};

export function DetectionOverlay({
  imageUrl,
  imageWidth,
  imageHeight,
  annotations,
}: DetectionOverlayProps) {
  const safeWidth = imageWidth || 1;
  const safeHeight = imageHeight || 1;

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
      <div className="relative overflow-hidden rounded-xl border border-slate-800">
        <img
          src={imageUrl}
          alt="Selected dataset asset"
          className="max-h-[520px] w-full object-contain"
        />
        <div className="pointer-events-none absolute inset-0">
          {annotations.map((annotation) => {
            const [x, y, width, height] = annotation.bbox;
            const style = {
              left: `${(x / safeWidth) * 100}%`,
              top: `${(y / safeHeight) * 100}%`,
              width: `${(width / safeWidth) * 100}%`,
              height: `${(height / safeHeight) * 100}%`,
            };

            const colorClasses =
              annotation.source === "model"
                ? "border-emerald-400/90 text-emerald-200 bg-emerald-500/15"
                : "border-blue-400/90 text-blue-200 bg-blue-500/20";

            return (
              <div
                key={annotation.id}
                className={`absolute rounded-md border-2 text-[11px] font-medium ${colorClasses}`}
                style={style}
              >
                <span className="inline-block rounded-br-md px-2 py-0.5">
                  {annotation.label} ({Math.round(annotation.confidence * 100)}%)
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
