from datetime import datetime
from pydantic import BaseModel


class Metadata(BaseModel):
    uuid: str
    key: str
    filename: str
    expired_at: int
    sharecode: str
    class Config:
        orm_mode = True


class CreatePost(Metadata):
    class Config:
        orm_mode = True