from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from . import models, schemas, crud, database, auth
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from datetime import timedelta
import os
from fastapi import status

models.Base.metadata.create_all(bind=database.engine)

app = FastAPI()

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

# Add auth routes
@app.post("/token", response_model=schemas.Token)
async def login_for_access_token(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(database.get_db)):
    user = crud.get_user_by_username(db, username=form_data.username)
    if not user or not auth.verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token_expires = timedelta(minutes=auth.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = auth.create_access_token(
        data={"sub": user.username}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

@app.post("/users/", response_model=schemas.User)
def create_user(user: schemas.UserCreate, db: Session = Depends(database.get_db)):
    db_user = crud.get_user_by_username(db, username=user.username)
    if db_user:
        raise HTTPException(status_code=400, detail="Username already registered")
    return crud.create_user(db=db, user=user)

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

# Add auth routes
@app.post("/token", response_model=schemas.Token)
async def login_for_access_token(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(database.get_db)):
    user = crud.get_user_by_username(db, username=form_data.username)
    if not user or not auth.verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token_expires = timedelta(minutes=auth.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = auth.create_access_token(
        data={"sub": user.username}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

@app.post("/users/", response_model=schemas.User)
def create_user(user: schemas.UserCreate, db: Session = Depends(database.get_db)):
    db_user = crud.get_user_by_username(db, username=user.username)
    if db_user:
        raise HTTPException(status_code=400, detail="Username already registered")
    return crud.create_user(db=db, user=user)


# Generic routes
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Luna Backend is running"}

@app.post("/executions/", response_model=schemas.WorkflowExecution)
def create_execution(execution: schemas.WorkflowExecutionCreate, db: Session = Depends(database.get_db)):
    db_execution = crud.create_execution(db=db, execution=execution)

    # Dynamic Task Execution from Database
    # 1. Find the robot/task definition by workflow_id
    robot = db.query(models.Robot).filter(models.Robot.workflow_id == execution.workflow_id).first()

    if robot and robot.script_content:
        import subprocess
        import platform
        import os
        import sys

        try:
            # DANGER: Executing arbitrary code from database.
            # This is exactly what the user requested for a flexible task runner.
            exec_globals = {
                "subprocess": subprocess,
                "platform": platform,
                "os": os,
                "sys": sys,
                "execution_id": db_execution.id
            }
            exec(robot.script_content, exec_globals)
            
            # Update status to completed (if script didn't fail)
            db_execution.status = "completed"
            db_execution.result = {"message": f"Task '{robot.name}' executed successfully from DB source."}
            db.commit()
            db.refresh(db_execution)
        except Exception as e:
            db_execution.status = "failed"
            db_execution.result = {"error": str(e)}
            db.commit()
            db.refresh(db_execution)
    
    # Fallback for hardcoded tests if needed, or if no DB script found
    elif execution.workflow_id == "open_excel":
        # ... legacy fallback code kept just in case ...
        pass

    return db_execution

@app.get("/executions/{execution_id}", response_model=schemas.WorkflowExecution)
def read_execution(execution_id: int, db: Session = Depends(database.get_db)):
    db_execution = crud.get_execution(db, execution_id=execution_id)
    if db_execution is None:
        raise HTTPException(status_code=404, detail="Execution not found")
    return db_execution

@app.get("/executions/", response_model=List[schemas.WorkflowExecution])
def read_executions(skip: int = 0, limit: int = 100, db: Session = Depends(database.get_db)):
    return crud.list_executions(db, skip=skip, limit=limit)

@app.get("/robots/", response_model=List[schemas.Robot])
def read_robots(db: Session = Depends(database.get_db)):
    return crud.get_robots(db)

@app.post("/robots/", response_model=schemas.Robot)
def create_robot(robot: schemas.RobotCreate, db: Session = Depends(database.get_db)):
    return crud.create_robot(db=db, robot=robot)
