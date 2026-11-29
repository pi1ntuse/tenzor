from fastapi import Depends, FastAPI, HTTPException, status
from sqlalchemy.orm import Session

from database import Base, SessionLocal, engine, get_db
from models import Category, Service
from schemas import ServiceCreate, ServiceResponse

app = FastAPI(title="Salon Services API")

INITIAL_CATEGORIES = [
    {"id": 1, "name": "Стрижки и укладки"},
    {"id": 2, "name": "Маникюр и педикюр"},
    {"id": 3, "name": "Брови и ресницы"},
    {"id": 4, "name": "Спа-процедуры"},
]


def seed_categories(db: Session) -> None:
    if db.query(Category).count() == 0:
        for item in INITIAL_CATEGORIES:
            db.add(Category(**item))
        db.commit()


@app.on_event("startup")
def on_startup() -> None:
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        seed_categories(db)
    finally:
        db.close()


@app.get("/services", response_model=list[ServiceResponse], status_code=status.HTTP_200_OK)
def get_services(db: Session = Depends(get_db)) -> list[Service]:
    return db.query(Service).all()


@app.post("/services", response_model=ServiceResponse, status_code=status.HTTP_201_CREATED)
def create_service(
    payload: ServiceCreate,
    db: Session = Depends(get_db),
) -> Service:
    category = db.query(Category).filter(Category.id == payload.categoryId).first()
    if category is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Category not found",
        )

    new_service = Service(
        categoryId=payload.categoryId,
        title=payload.title,
        desc=payload.desc,
        duration=payload.duration,
        price=payload.price,
    )
    db.add(new_service)
    db.commit()
    db.refresh(new_service)
    return new_service
