from pydantic import BaseModel
from typing import List, Optional

class ProjectModel(BaseModel):
    title: str
    hook: str
    description: str
    tech_stack: List[str]
    role: str
    github: Optional[str] = None
    live: Optional[str] = None
