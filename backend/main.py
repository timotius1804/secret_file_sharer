from fastapi import FastAPI
from datetime import datetime, timedelta
from fastapi.middleware.cors import CORSMiddleware
import models
from database import engine, Base
import posts


models.Base.metadata.create_all(bind=engine)

app = FastAPI(host="0.0.0.0", port=8000)
app.include_router(posts.router)

# Define which origins are allowed to call your API
origins = [
    "http://localhost:3000", # React default
    "http://localhost:5173", # Vite default
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get('/')
def read_root():
    return {"message": "Welcome to the Secret File Sharing API"}