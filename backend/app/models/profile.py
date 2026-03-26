from pydantic import BaseModel

class ProfileModel(BaseModel):
    name: str
    role: str
    subtitle: str
    intro: str
    location: str
    email: str
    phone: str
    github: str
    linkedin: str
