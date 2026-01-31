from app.database import engine, Base, SessionLocal
from app import models

# 1. Reset Tables (Drop & Create to apply new schema)
print("Dropping all tables (resetting schema)...")
try:
    Base.metadata.drop_all(bind=engine)
    print("Tables dropped.")
except Exception as e:
    print(f"Error dropping tables: {e}")

print("Creating tables...")
Base.metadata.create_all(bind=engine)
print("Tables created.")

# 2. Seed Data
print("Seeding data...")
db = SessionLocal()

# Add Open Excel Robot with Dynamic Script
script_code = """
import subprocess
# Open Excel on Windows
subprocess.Popen(["start", "excel"], shell=True)
"""

robot = models.Robot(
    name="Open Excel",
    company="Internal",
    description="Launches Microsoft Excel using DB-stored Python script.",
    workflow_id="open_excel",
    script_content=script_code
)

db.add(robot)
db.commit()
db.close()

print("Database seeded successfully with 'Open Excel' robot.")
