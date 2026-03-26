from fastapi import APIRouter
from app.models.profile import ProfileModel
from app.services import content_service

router = APIRouter()

@router.get("/", response_model=ProfileModel)
def get_portfolio():
    return content_service.get_profile()
