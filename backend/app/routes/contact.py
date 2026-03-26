from fastapi import APIRouter
from pydantic import BaseModel, EmailStr

router = APIRouter()

class ContactMessage(BaseModel):
    name: str
    email: EmailStr
    message: str

@router.post("/")
def send_message(payload: ContactMessage):
    # TODO: integrate email service (e.g. Resend, SendGrid, or SMTP)
    print(f"Message received from {payload.name} <{payload.email}>")
    return {"status": "received", "message": "Thank you for your correspondence."}
