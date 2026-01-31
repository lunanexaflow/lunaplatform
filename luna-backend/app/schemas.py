from pydantic import BaseModel
from typing import Optional, List, Any
from datetime import datetime

class WorkflowExecutionBase(BaseModel):
    workflow_id: str
    status: str = "pending"
    result: Optional[Any] = None

class WorkflowExecutionCreate(WorkflowExecutionBase):
    pass

class WorkflowExecution(WorkflowExecutionBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

class RobotBase(BaseModel):
    name: str
    company: str
    description: Optional[str] = None
    workflow_id: str
    script_content: Optional[str] = None

class RobotCreate(RobotBase):
    pass

class Robot(RobotBase):
    id: int

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None

class UserBase(BaseModel):
    username: str

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    is_active: bool

    class Config:
        from_attributes = True
