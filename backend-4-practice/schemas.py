from pydantic import BaseModel, ConfigDict, Field, field_validator


class ServiceCreate(BaseModel):
    categoryId: int = Field(..., gt=0)
    title: str = Field(..., min_length=1, max_length=100)
    desc: str = Field(..., min_length=1, max_length=100)
    duration: int = Field(..., ge=30, le=180)
    price: float = Field(..., gt=0)

    @field_validator("title", "desc")
    @classmethod
    def strip_and_check_non_empty(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Поле не может быть пустым")
        return cleaned


class ServiceResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    categoryId: int
    title: str
    desc: str
    duration: int
    price: float
