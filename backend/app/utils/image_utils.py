import base64

import cv2
import numpy as np


def decode_image(file_bytes: bytes) -> np.ndarray:
    image_array = np.frombuffer(file_bytes, dtype=np.uint8)
    image = cv2.imdecode(image_array, cv2.IMREAD_COLOR)
    if image is None:
        raise ValueError("Unable to decode image. Ensure a valid image file is uploaded.")
    return image


def encode_png_base64(image: np.ndarray) -> str:
    success, encoded = cv2.imencode(".png", image)
    if not success:
        raise ValueError("Failed to encode processed image output.")
    return base64.b64encode(encoded.tobytes()).decode("utf-8")


def clamp_bbox(
    x: int,
    y: int,
    width: int,
    height: int,
    frame_width: int,
    frame_height: int,
) -> tuple[int, int, int, int]:
    safe_x = max(0, min(x, max(0, frame_width - 1)))
    safe_y = max(0, min(y, max(0, frame_height - 1)))
    safe_w = max(1, min(width, max(1, frame_width - safe_x)))
    safe_h = max(1, min(height, max(1, frame_height - safe_y)))
    return safe_x, safe_y, safe_w, safe_h
