import { type DragEvent, useRef } from "react";

type DatasetUploaderProps = {
  onFilesAdded: (files: File[]) => void;
};

export function DatasetUploader({ onFilesAdded }: DatasetUploaderProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const emitFiles = (fileList: FileList | null) => {
    if (!fileList) {
      return;
    }
    const files = Array.from(fileList).filter((file) => file.type.startsWith("image/"));
    if (files.length > 0) {
      onFilesAdded(files);
    }
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    emitFiles(event.dataTransfer.files);
  };

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 shadow-lg">
      <h2 className="text-lg font-semibold text-slate-100">Dataset Upload</h2>
      <p className="mt-1 text-sm text-slate-400">
        Drag and drop multiple images, or select files manually.
      </p>

      <div
        onDrop={handleDrop}
        onDragOver={(event) => event.preventDefault()}
        className="mt-4 flex min-h-32 cursor-pointer items-center justify-center rounded-xl border border-dashed border-blue-500/50 bg-slate-950/60 p-6 text-center transition hover:border-blue-400"
        onClick={() => inputRef.current?.click()}
      >
        <div>
          <p className="text-sm font-medium text-slate-200">Drop images here</p>
          <p className="mt-1 text-xs text-slate-500">JPG, PNG, WEBP supported</p>
        </div>
      </div>

      <button
        type="button"
        className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-500"
        onClick={() => inputRef.current?.click()}
      >
        Select Images
      </button>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(event) => emitFiles(event.target.files)}
      />
    </section>
  );
}
