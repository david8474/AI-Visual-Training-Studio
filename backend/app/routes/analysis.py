from fastapi import APIRouter, File, HTTPException, UploadFile, status

from app.schemas import AnalyzeImageResponse
from app.services import analyze_uploaded_image

router = APIRouter(tags=["analysis"])


@router.post(
    "/analyze-image",
    response_model=AnalyzeImageResponse,
    summary="Analyze an uploaded image with mocked detection outputs",
)
async def analyze_image(file: UploadFile = File(...)) -> AnalyzeImageResponse:
    if not file.filename:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Uploaded file must include a filename.",
        )

    if file.content_type and not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Only image uploads are supported.",
        )

    file_bytes = await file.read()
    if not file_bytes:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Uploaded file is empty.",
        )

    try:
        return analyze_uploaded_image(file_bytes=file_bytes, filename=file.filename)
    except ValueError as error:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(error),
        ) from error
