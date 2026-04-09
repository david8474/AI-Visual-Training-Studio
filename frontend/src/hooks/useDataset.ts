import { useMemo, useState } from "react";

import type { DatasetImage } from "../types/analysis";
import { getImageDimensions } from "../utils/image";

type UseDatasetReturn = {
  images: DatasetImage[];
  selectedImageId: string | null;
  selectedImage: DatasetImage | null;
  addFiles: (fileList: FileList | File[]) => Promise<void>;
  selectImage: (id: string) => void;
  totalCount: number;
};

export function useDataset(): UseDatasetReturn {
  const [images, setImages] = useState<DatasetImage[]>([]);
  const [selectedImageId, setSelectedImageId] = useState<string | null>(null);

  const selectedImage = useMemo(
    () => images.find((image) => image.id === selectedImageId) ?? null,
    [images, selectedImageId],
  );

  const addFiles = async (fileList: FileList | File[]): Promise<void> => {
    const files = Array.from(fileList).filter((file) => file.type.startsWith("image/"));
    const prepared = await Promise.all(
      files.map(async (file) => {
        const objectUrl = URL.createObjectURL(file);
        const { width, height } = await getImageDimensions(objectUrl);
        return {
          id: crypto.randomUUID(),
          file,
          previewUrl: objectUrl,
          filename: file.name,
          width,
          height,
          uploadedAt: new Date().toISOString(),
        } satisfies DatasetImage;
      }),
    );

    setImages((previous) => {
      const merged = [...previous, ...prepared];
      if (!selectedImageId && merged.length > 0) {
        setSelectedImageId(merged[0].id);
      }
      return merged;
    });
  };

  const selectImage = (id: string): void => {
    setSelectedImageId(id);
  };

  return {
    images,
    selectedImageId,
    selectedImage,
    addFiles,
    selectImage,
    totalCount: images.length,
  };
}
