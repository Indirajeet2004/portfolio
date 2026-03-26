from fastapi import APIRouter
from fastapi.responses import FileResponse
import os

router = APIRouter()

STORAGE_ROOT = os.path.join(os.path.dirname(__file__), "../../../../storage")

@router.get("/{category}/{filename}")
def get_asset(category: str, filename: str):
    file_path = os.path.join(STORAGE_ROOT, category, filename)
    if os.path.exists(file_path):
        return FileResponse(file_path)
    return {"error": "Asset not found."}
