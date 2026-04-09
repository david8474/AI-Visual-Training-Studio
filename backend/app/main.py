from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.analysis import router as analysis_router


def create_app() -> FastAPI:
    app = FastAPI(
        title="AI Visual Training Studio API",
        version="1.0.0",
        description="API for image analysis, detections, and annotation workflows.",
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @app.get("/health", tags=["system"])
    def health_check() -> dict[str, str]:
        return {"status": "ok"}

    app.include_router(analysis_router, prefix="/api")
    return app


app = create_app()
