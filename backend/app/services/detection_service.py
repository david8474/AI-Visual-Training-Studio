from random import Random

from app.schemas.analysis import DetectionObject

YOLO_LABELS = [
    "person",
    "car",
    "bicycle",
    "dog",
    "traffic_light",
    "bus",
    "truck",
    "backpack",
    "motorcycle",
    "stop_sign",
]

SCENE_TEMPLATES = [
    "A street scene with multiple vehicles and pedestrians moving through frame.",
    "An active outdoor environment with mixed object classes and depth variation.",
    "An urban traffic context with road users and supporting street infrastructure.",
    "A dynamic scene suitable for object-detection model training and validation.",
]


def _seed_from_hint(seed_hint: str) -> int:
    return sum(ord(ch) for ch in seed_hint) + (len(seed_hint) * 97)


def generate_mock_detections(width: int, height: int, seed_hint: str) -> list[DetectionObject]:
    rng = Random(_seed_from_hint(seed_hint))
    detection_count = rng.randint(2, 6)
    detections: list[DetectionObject] = []

    for _ in range(detection_count):
        box_w = rng.randint(max(36, width // 12), max(72, width // 4))
        box_h = rng.randint(max(36, height // 10), max(88, height // 3))
        x = rng.randint(0, max(0, width - box_w))
        y = rng.randint(0, max(0, height - box_h))

        detections.append(
            DetectionObject(
                label=rng.choice(YOLO_LABELS),
                confidence=round(rng.uniform(0.62, 0.98), 2),
                bbox=(x, y, box_w, box_h),
            )
        )

    return detections


def build_scene_description(detections: list[DetectionObject]) -> str:
    if not detections:
        return "A neutral scene with no confident objects detected."

    labels = sorted({det.label for det in detections})
    label_summary = ", ".join(labels[:4])
    rng = Random(len(detections) + sum(len(label) for label in labels))
    prefix = rng.choice(SCENE_TEMPLATES)
    return f"{prefix} Detected classes include: {label_summary}."
