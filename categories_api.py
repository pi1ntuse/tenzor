from fastapi import FastAPI, HTTPException, status
from fastapi.responses import PlainTextResponse
from pydantic import BaseModel

app = FastAPI(title="Categories API")


class Category(BaseModel):
    id: int
    name: str
    servicesCount: int


CATEGORIES: list[Category] = [
    Category(id=1, name="Стрижки и укладки", servicesCount=5),
    Category(id=2, name="Маникюр и педикюр", servicesCount=5),
    Category(id=3, name="Брови и ресницы", servicesCount=4),
    Category(id=4, name="Спа-процедуры", servicesCount=4),
]


@app.get("/categories", response_model=list[Category], status_code=status.HTTP_200_OK)
def get_categories() -> list[Category]:
    return CATEGORIES


@app.get("/categories/{category_id}", response_model=Category, status_code=status.HTTP_200_OK)
def get_category_by_id(category_id: int) -> Category:
    for category in CATEGORIES:
        if category.id == category_id:
            return category
    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail="Сategory not found",
    )


@app.exception_handler(HTTPException)
async def http_exception_handler(request, exc: HTTPException):
    if exc.status_code == status.HTTP_404_NOT_FOUND:
        return PlainTextResponse(content=str(exc.detail), status_code=status.HTTP_404_NOT_FOUND)
    return PlainTextResponse(content=str(exc.detail), status_code=exc.status_code)


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
