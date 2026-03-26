from pydantic import BaseModel
from typing import Optional

class AssetModel(BaseModel):
    name: str
    category: str  # e.g. glb, textures, previews, lqip, fallback
    url: Optional[str] = None
    file_path: Optional[str] = None
