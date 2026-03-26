from fastapi import APIRouter
from typing import List
from app.models.certification import CertificationModel
from app.services import certificate_service

router = APIRouter()

@router.get("/", response_model=List[CertificationModel])
def get_certifications():
    return certificate_service.get_all_certifications()
