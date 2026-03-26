from fastapi import APIRouter

from app.api.v1.endpoints import achievements, admin, auth, capsule, chatbot, health, mood, recommendations, sessions

api_router = APIRouter()
api_router.include_router(health.router, tags=["health"])
api_router.include_router(auth.router, tags=["auth"])
api_router.include_router(sessions.router, tags=["sessions"])
api_router.include_router(recommendations.router, tags=["recommendations"])
api_router.include_router(chatbot.router, tags=["chatbot"])
api_router.include_router(mood.router, tags=["mood"])
api_router.include_router(capsule.router, tags=["capsule"])
api_router.include_router(achievements.router, tags=["achievements"])
api_router.include_router(admin.router, tags=["admin"])
