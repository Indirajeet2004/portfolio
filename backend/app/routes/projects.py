from fastapi import APIRouter
from typing import List
from app.models.project import ProjectModel
from app.services import project_service

router = APIRouter()

@router.get("/", response_model=List[ProjectModel])
def get_projects():
    return project_service.get_all_projects()
