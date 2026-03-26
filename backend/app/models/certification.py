from pydantic import BaseModel
from typing import Optional

class CertificationModel(BaseModel):
    title: str
    issuer: str
    year: str
    drive_url: Optional[str] = None
    category: Optional[str] = None
