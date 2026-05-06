from database import Base
from sqlalchemy import Column, Integer, String, TIMESTAMP, Boolean, text


class Post(Base):
    __tablename__ = "secret"

    uuid = Column(String,primary_key=True,nullable=False)
    filename = Column(String,nullable=False)
    key = Column(String,nullable=False)
    expired_at = Column(Integer,nullable=False)
    sharecode = Column(String,nullable=False)
    # title = Column(String,nullable=False)
    # published = Column(Boolean, server_default='TRUE')
    # created_at = Column(TIMESTAMP(timezone=True), server_default=text('now()'))