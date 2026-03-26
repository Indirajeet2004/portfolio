from typing import List
from app.models.certification import CertificationModel

CERTIFICATIONS = [
    {"title": "Data Science for Engineers", "issuer": "NPTEL", "year": "2023"},
    {"title": "Technical English for Engineers", "issuer": "NPTEL", "year": "2023"},
    {"title": "Introduction to Internet of Things", "issuer": "NPTEL", "year": "2023"},
    {"title": "HTML and CSS Basics", "issuer": "freeCodeCamp", "year": "2023"},
    {"title": "Machine Learning", "issuer": "Great Learning", "year": "2024"},
]

def get_all_certifications() -> List[CertificationModel]:
    return [CertificationModel(**c) for c in CERTIFICATIONS]
