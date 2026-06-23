from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import get_settings
from app.core.logging import configure_logging
from app.routers import health, lessons


settings = get_settings()
configure_logging(settings.log_level)

app = FastAPI(
    title="Teacher Copilot API",
    version="0.1.0",
    description="API for the Teacher Copilot MVP vertical slice.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router)
app.include_router(lessons.router, prefix="/api")
