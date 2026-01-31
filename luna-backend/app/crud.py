from sqlalchemy.orm import Session
from . import models, schemas, auth

def get_execution(db: Session, execution_id: int):
    return db.query(models.WorkflowExecution).filter(models.WorkflowExecution.id == execution_id).first()

def create_execution(db: Session, execution: schemas.WorkflowExecutionCreate):
    db_execution = models.WorkflowExecution(**execution.dict())
    db.add(db_execution)
    db.commit()
    db.refresh(db_execution)
    return db_execution

def list_executions(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.WorkflowExecution).offset(skip).limit(limit).all()

def get_robots(db: Session):
    return db.query(models.Robot).all()

def create_robot(db: Session, robot: schemas.RobotCreate):
    db_robot = models.Robot(**robot.dict())
    db.add(db_robot)
    db.commit()
    db.refresh(db_robot)
    return db_robot

def get_user_by_username(db: Session, username: str):
    return db.query(models.User).filter(models.User.username == username).first()

def create_user(db: Session, user: schemas.UserCreate):
    hashed_password = auth.get_password_hash(user.password)
    db_user = models.User(username=user.username, hashed_password=hashed_password)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user
