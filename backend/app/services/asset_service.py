"""Asset service — resolves storage paths and URLs for project previews, GLBs, etc."""
import os

STORAGE_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../storage"))

def get_asset_path(category: str, filename: str) -> str | None:
    path = os.path.join(STORAGE_ROOT, category, filename)
    return path if os.path.exists(path) else None

def list_category(category: str) -> list[str]:
    cat_path = os.path.join(STORAGE_ROOT, category)
    if not os.path.isdir(cat_path):
        return []
    return os.listdir(cat_path)
