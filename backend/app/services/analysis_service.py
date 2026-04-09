from datetime import datetime, timezone

from app.schemas.analysis import AnalyzeImageResponse, ImageMetadata
from app.services.detection_service import build_scene_description, generate_mock_detections
from app.services.image_processing_service import decode_image, generate_processed_images


def analyze_uploaded_image(image_bytes: bytes, filename: str) -> AnalyzeImageResponse:
    image = decode_image(image_bytes)
    height, width = image.shape[:2]

    detections = generate_mock_detections(
        width=width,
        height=height,
        seed_hint=f"{filename}:{len(image_bytes)}",
    )
    description = build_scene_description(detections)
    processed_images = generate_processed_images(image)

    metadata = ImageMetadata(
        filename=filename,
        image_size=(width, height),
        processed_at=datetime.now(timezone.utc),
    )

    return AnalyzeImageResponse(
        objects=detections,
        description=description,
        metadata=metadata,
        processed_images=processed_images,
    )
