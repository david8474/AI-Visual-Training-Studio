from datetime import datetime

from pydantic import BaseModel, Field


class DetectionObject(BaseModel):
    label: str = Field(..., examples=["person"])
    confidence: float = Field(..., ge=0.0, le=1.0, examples=[0.92])
    bbox: tuple[int, int, int, int] = Field(
        ...,
        description="Bounding box in [x, y, width, height] format.",
        examples=[[120, 80, 60, 140]],
    )


class ImageMetadata(BaseModel):
    filename: str
    image_size: tuple[int, int] = Field(..., description="[width, height]")
    processed_at: datetime


class ProcessedImageOutputs(BaseModel):
    grayscale: str = Field(..., description="Base64-encoded PNG image.")
    blur: str = Field(..., description="Base64-encoded PNG image.")
    edge: str = Field(..., description="Base64-encoded PNG image.")


class AnalyzeImageResponse(BaseModel):
    objects: list[DetectionObject]
    description: str
    metadata: ImageMetadata
    processed_images: ProcessedImageOutputs
