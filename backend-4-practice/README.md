# Backend — Задание 4. Pydantic и создание услуг

## Запуск
```bash
pip install -r requirements.txt
uvicorn main:app --reload
```

## Эндпоинты
- `POST /services` — создание новой услуги с валидацией через `ServiceCreate` (возвращает `201 Created`, при ошибке валидации — `422 Unprocessable Entity`)
- `GET /services` — получение списка услуг из БД
