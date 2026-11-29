from fastapi import Depends, FastAPI, HTTPException, Query, status
from sqlalchemy.orm import Session

from database import Base, SessionLocal, engine, get_db
from models import Master
from schemas import MasterResponse

app = FastAPI(title="Salon Masters API")

INITIAL_MASTERS = [
    {"name": "Анна", "specialization": "Парикмахер"},
    {"name": "Мария", "specialization": "Визажист"},
]


def seed_masters(db: Session) -> None:
    if db.query(Master).count() == 0:
        for item in INITIAL_MASTERS:
            db.add(Master(**item))
        db.commit()


@app.on_event("startup")
def on_startup() -> None:
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        seed_masters(db)
    finally:
        db.close()


@app.get("/masters", response_model=list[MasterResponse], status_code=status.HTTP_200_OK)
def get_masters(
    specialization: str | None = Query(default=None),
    db: Session = Depends(get_db),
) -> list[Master]:
    query = db.query(Master)
    if specialization is not None and specialization.strip() != "":
        query = query.filter(Master.specialization == specialization.strip())
    return query.all()


@app.get("/masters/{master_id}", response_model=MasterResponse, status_code=status.HTTP_200_OK)
def get_master_by_id(
    master_id: int,
    db: Session = Depends(get_db),
) -> Master:
    master = db.query(Master).filter(Master.id == master_id).first()
    if master is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Master not found",
        )
    return master
