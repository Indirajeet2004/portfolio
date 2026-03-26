"""Contact service — handles email dispatch on inquiry submissions."""
import smtplib
from email.message import EmailMessage
import os

SMTP_HOST = os.getenv("SMTP_HOST", "smtp.gmail.com")
SMTP_PORT = int(os.getenv("SMTP_PORT", "587"))
SMTP_USER = os.getenv("SMTP_USER", "")
SMTP_PASS = os.getenv("SMTP_PASS", "")
CONTACT_DEST = os.getenv("CONTACT_DEST", "indirajeetnarayan@gmail.com")

def send_contact_email(name: str, email: str, message: str) -> bool:
    try:
        msg = EmailMessage()
        msg["Subject"] = f"Portfolio Contact from {name}"
        msg["From"] = SMTP_USER
        msg["To"] = CONTACT_DEST
        msg.set_content(f"From: {name} <{email}>\n\n{message}")
        with smtplib.SMTP(SMTP_HOST, SMTP_PORT) as s:
            s.starttls()
            s.login(SMTP_USER, SMTP_PASS)
            s.send_message(msg)
        return True
    except Exception as e:
        print(f"Email failed: {e}")
        return False
