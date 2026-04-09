import cv2
import numpy as np

from app.schemas.analysis import ProcessedImageOutputs
from app.utils.image_utils import encode_png_base64


def generate_processed_images(image: np.ndarray) -> ProcessedImageOutputs:
    grayscale = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    blur = cv2.GaussianBlur(image, (9, 9), sigmaX=1.5)
    edge = cv2.Canny(grayscale, threshold1=75, threshold2=160)

    return ProcessedImageOutputs(
        grayscale=encode_png_base64(grayscale),
        blur=encode_png_base64(blur),
        edge=encode_png_base64(edge),
    )
