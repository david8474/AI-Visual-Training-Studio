import { useMemo, useState } from "react";

import { AnnotationEditor } from "../components/AnnotationEditor";
import { DatasetUploader } from "../components/DatasetUploader";
import { DetectionOverlay } from "../components/DetectionOverlay";
import { FiltersPreview } from "../components/FiltersPreview";
import { ImageGallery } from "../components/ImageGallery";
import { ResultsPanel } from "../components/ResultsPanel";
import { Toolbar } from "../components/Toolbar";
import { useAnalysis } from "../hooks/useAnalysis";
import { useDataset } from "../hooks/useDataset";
import type { AnnotationDraft, AnnotationExportPayload } from "../types/annotation";
import { buildDataUrlFromBase64, clampBoundingBox } from "../utils/image";

export function StudioPage() {
  const { images, selectedImageId, selectedImage, addFiles, selectImage, totalCount } = useDataset();
  const { result, isLoading, errorMessage, runAnalysis, clearAnalysis } = useAnalysis();
  const [annotations, setAnnotations] = useState<AnnotationDraft[]>([]);

  const handleRunAnalysis = async (): Promise<void> => {
    if (!selectedImage) {
      return;
    }
    const response = await runAnalysis(selectedImage.file);
    setAnnotations(
      response?.objects.map((object, index) => ({
        id: `det-${index}-${object.label}`,
        label: object.label,
        confidence: object.confidence,
        bbox: object.bbox,
        source: "model",
      })) ?? [],
    );
  };

  const handleAddAnnotation = (): void => {
    if (!selectedImage) {
      return;
    }
    const width = Math.max(48, Math.round(selectedImage.width * 0.2));
    const height = Math.max(48, Math.round(selectedImage.height * 0.2));
    setAnnotations((current) => [
      ...current,
      {
        id: `manual-${Date.now()}`,
        label: "custom_object",
        confidence: 0.5,
        bbox: [24, 24, width, height],
        source: "manual",
      },
    ]);
  };

  const handleDeleteAnnotation = (id: string): void => {
    setAnnotations((current) => current.filter((item) => item.id !== id));
  };

  const handleUpdateAnnotation = (next: AnnotationDraft): void => {
    if (!selectedImage) {
      return;
    }
    const normalized: AnnotationDraft = {
      ...next,
      bbox: clampBoundingBox(next.bbox, selectedImage.width, selectedImage.height),
      confidence: Math.min(1, Math.max(0, next.confidence)),
    };
    setAnnotations((current) =>
      current.map((item) => (item.id === normalized.id ? normalized : item)),
    );
  };

  const handleSelectImage = (id: string): void => {
    selectImage(id);
    clearAnalysis();
    setAnnotations([]);
  };

  const annotationExport = useMemo<AnnotationExportPayload | null>(() => {
    if (!selectedImage) {
      return null;
    }
    return {
      dataset: "internal-vision-dataset",
      image: {
        filename: selectedImage.file.name,
        width: selectedImage.width,
        height: selectedImage.height,
      },
      exported_at: new Date().toISOString(),
      annotations: annotations.map((item) => ({
        id: item.id,
        label: item.label,
        confidence: item.confidence,
        bbox: item.bbox,
        source: item.source,
      })),
    };
  }, [annotations, selectedImage]);

  const sceneDescription = result?.description ?? "Run AI analysis to generate a scene summary.";

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[1440px] flex-col gap-4 p-4 lg:p-6">
      <header className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-blue-400">
              Internal Computer Vision Ops
            </p>
            <h1 className="text-2xl font-semibold text-slate-100">AI Visual Training Studio</h1>
            <p className="mt-1 text-sm text-slate-400">
              Upload assets, run model-style analysis, validate detections, and export training
              annotations.
            </p>
          </div>
          <div className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-slate-300">
            Dark dashboard • Portfolio-ready AI data workflow
          </div>
        </div>
      </header>

      <Toolbar
        selectedImageName={selectedImage?.file.name}
        disabled={!selectedImage}
        loading={isLoading}
        onRunAnalysis={handleRunAnalysis}
      />

      {errorMessage ? (
        <section className="rounded-xl border border-red-900 bg-red-950/40 px-4 py-3 text-sm text-red-200">
          {errorMessage}
        </section>
      ) : null}

      <div className="grid gap-4 xl:grid-cols-[360px_1fr_420px]">
        <section className="flex flex-col gap-4">
          <DatasetUploader onFilesAdded={addFiles} />
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 text-xs text-slate-400">
            Dataset assets: <span className="font-semibold text-slate-200">{totalCount}</span>
          </div>
          <ImageGallery
            images={images}
            selectedImageId={selectedImageId}
            onSelectImage={handleSelectImage}
          />
        </section>

        <section className="flex flex-col gap-4">
          <article className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-300">
              Detection Overlay
            </h2>
            {selectedImage ? (
              <DetectionOverlay
                imageUrl={selectedImage.previewUrl}
                imageWidth={selectedImage.width}
                imageHeight={selectedImage.height}
                annotations={annotations}
              />
            ) : (
              <p className="text-sm text-slate-400">Upload and select an image to begin.</p>
            )}
          </article>

          <article className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-300">
              Scene Description
            </h2>
            <p className="text-sm text-slate-200">{sceneDescription}</p>
          </article>

          <FiltersPreview
            grayscaleUrl={result ? buildDataUrlFromBase64(result.processed_images.grayscale) ?? null : null}
            blurUrl={result ? buildDataUrlFromBase64(result.processed_images.blur) ?? null : null}
            edgeUrl={result ? buildDataUrlFromBase64(result.processed_images.edge) ?? null : null}
          />
        </section>

        <section className="flex flex-col gap-4">
          <AnnotationEditor
            annotations={annotations}
            imageWidth={selectedImage?.width ?? 1}
            imageHeight={selectedImage?.height ?? 1}
            onAdd={handleAddAnnotation}
            onDelete={handleDeleteAnnotation}
            onChange={handleUpdateAnnotation}
          />
          <ResultsPanel
            detections={result?.objects ?? []}
            sceneDescription={sceneDescription}
            rawAnalysis={result}
            annotationExport={annotationExport}
            selectedFilename={selectedImage?.file.name}
          />
        </section>
      </div>
    </div>
  );
}
