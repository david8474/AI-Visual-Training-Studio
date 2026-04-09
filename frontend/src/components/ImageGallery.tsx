import type { DatasetImage } from "../types/analysis";

type ImageGalleryProps = {
  images: DatasetImage[];
  selectedImageId: string | null;
  onSelectImage: (imageId: string) => void;
};

export function ImageGallery({
  images,
  selectedImageId,
  onSelectImage,
}: ImageGalleryProps) {
  if (images.length === 0) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 text-sm text-slate-400">
        Uploaded images will appear here.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
      {images.map((image) => {
        const isActive = selectedImageId === image.id;
        return (
          <button
            key={image.id}
            type="button"
            onClick={() => onSelectImage(image.id)}
            className={`rounded-xl border p-2 text-left transition ${
              isActive
                ? "border-blue-500 bg-blue-950/40"
                : "border-slate-800 bg-slate-900/70 hover:border-slate-600"
            }`}
          >
            <img
              src={image.previewUrl}
              alt={image.filename}
              className="h-28 w-full rounded-md object-cover"
            />
            <div className="mt-2 truncate text-xs text-slate-300">{image.filename}</div>
            <div className="text-[11px] text-slate-500">
              {image.width} x {image.height}
            </div>
          </button>
        );
      })}
    </div>
  );
}
