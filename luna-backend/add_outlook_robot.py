from app.database import SessionLocal
from app import models

db = SessionLocal()

# Script to send email via Outlook
outlook_script = """
import win32com.client as win32

try:
    outlook = win32.Dispatch('outlook.application')
    mail = outlook.CreateItem(0)
    mail.To = 'adrian.czyrek5@gmail.com'
    mail.Subject = 'LUNA Robot Notification'
    mail.Body = 'This is an empty message sent by LUNA Robot.'
    mail.Send()
    print("Email sent successfully to adrian.czyrek5@gmail.com")
except Exception as e:
    raise Exception(f"Failed to send email: {str(e)}")
"""

# Check if already exists to avoid duplicates
existing = db.query(models.Robot).filter(models.Robot.workflow_id == "send_outlook_email").first()
if existing:
    print("Updating existing Outlook Robot...")
    existing.script_content = outlook_script
    existing.name = "Send Outlook Email"
    existing.description = "Opens Outlook and sends an empty email to adrian.czyrek5@gmail.com"
else:
    print("Creating new Outlook Robot...")
    robot = models.Robot(
        name="Send Outlook Email",
        company="Internal",
        description="Opens Outlook and sends an empty email to adrian.czyrek5@gmail.com",
        workflow_id="send_outlook_email",
        script_content=outlook_script
    )
    db.add(robot)

db.commit()
db.close()
print("Outlook Robot added/updated successfully.")
