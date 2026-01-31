from sqlalchemy.orm import Session
from app import models, schemas, crud, database

db = database.SessionLocal()

def create_admin_user():
    username = "admin"
    password = "adminpassword123"
    
    print(f"Checking if user '{username}' exists...")
    user = crud.get_user_by_username(db, username)
    if not user:
        print(f"Creating user '{username}'...")
        user_in = schemas.UserCreate(username=username, password=password)
        crud.create_user(db, user_in)
        print(f"User '{username}' created successfully!")
    else:
        print(f"User '{username}' already exists.")

if __name__ == "__main__":
    create_admin_user()
