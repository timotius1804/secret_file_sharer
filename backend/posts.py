import os
import random
from typing import List
from fastapi import File, HTTPException, Depends, UploadFile
from sqlalchemy.orm import Session
import models
import schema
from fastapi import APIRouter
from database import get_db
from dotenv import load_dotenv
import boto3
import uuid
load_dotenv()

router = APIRouter(
    prefix='/posts',
    tags=['Posts']
)
access_key = os.getenv("WASABI_ACCESS_KEY")
secret_key = os.getenv("WASABI_SECRET_KEY")
bucket_name = os.getenv("WASABI_BUCKET")
endpoint = os.getenv("WASABI_ENDPOINT")

s3_client = boto3.client(
    's3',
    aws_access_key_id=access_key,
    aws_secret_access_key=secret_key,
    endpoint_url=f'https://{endpoint}'
)

@router.get('/', response_model=List[schema.CreatePost])
def test_posts(db: Session = Depends(get_db)):

    post = db.query(models.Post).all()


    return  post

@router.post('/', response_model=List[schema.CreatePost])
def test_posts_sent(post_post:schema.CreatePost, db:Session = Depends(get_db)):

    new_post = models.Post(**post_post.dict())
    db.add(new_post)
    db.commit()
    db.refresh(new_post)

    return [new_post]

@router.get('/sharecode/{sharecode}')
def get_file_by_sharecode(sharecode: str, db: Session = Depends(get_db)):
    post = db.query(models.Post).filter(models.Post.sharecode == sharecode).first()
    if post is None:
        raise HTTPException(detail="Sharecode not found")
        return post
    else:
        link = s3_client.generate_presigned_url(
            'get_object',
            Params={'Bucket': bucket_name, 'Key': post.key},
            ExpiresIn=3600
        )
        return link

@router.post('/test') 
def test_endpoint(file: UploadFile = File(...), db:Session = Depends(get_db)):
    uuid_str = str(uuid.uuid4())
    key = f"{uuid_str}_{file.filename}"
    filename = str(file.filename)
    expiration = 3600

    while True:
        sharecode = random.randint(100000, 999999)
        existing_post = db.query(models.Post).filter(models.Post.sharecode == str(sharecode)).first()
        if not existing_post:
            break
    new_post = models.Post(
        uuid=uuid_str,
        key=key,
        filename=filename,
        expired_at=expiration,
        sharecode=sharecode
    )

    db.add(new_post)
    db.commit()
    db.refresh(new_post)

    file_content = file.file.read()
    s3_client.put_object(Bucket=bucket_name, Key=key, Body=file_content, ContentType=file.content_type)
    return sharecode

@router.get('/{id}', response_model=schema.CreatePost)
def get_test_one_post(id:int ,db:Session = Depends(get_db)):

    idv_post = db.query(models.Post).filter(models.Post.id == id).first()

    if idv_post is None:
        raise HTTPException(detail=f"The id: {id} you requested for does not exist")
    return idv_post

