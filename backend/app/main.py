from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from email.mime.text import MIMEText
from dotenv import load_dotenv
import os
import smtplib

load_dotenv()

a = FastAPI()

a.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174", "https://your-frontend-domain.vercel.app"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class M(BaseModel):
    name: str
    email: EmailStr
    phone: str
    message: str

@a.get("/")
def r():
    return {"ok": True}

@a.post("/contact")
def s(x: M):
    u = os.getenv("SMTP_USER")
    p = os.getenv("SMTP_PASS")
    h = os.getenv("SMTP_HOST", "smtp.gmail.com")
    t = int(os.getenv("SMTP_PORT", "587"))
    f = os.getenv("MAIL_FROM", u)
    m = os.getenv("MAIL_TO", u)

    if not u or not p or not m:
        raise HTTPException(status_code=500, detail="Mail configuration missing")

    b = f"""
New portfolio message

Name: {x.name}
Email: {x.email}
Phone: {x.phone}

Message:
{x.message}
"""

    y = MIMEText(b)
    y["Subject"] = f"Portfolio Contact from {x.name}"
    y["From"] = str(f)
    y["To"] = str(m)
    y["Reply-To"] = x.email

    try:
        with smtplib.SMTP(str(h), t) as z:
            z.starttls()
            z.login(str(u), str(p))
            z.sendmail(str(f), [str(m)], y.as_string())
        return {"ok": True, "message": "Message sent successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
