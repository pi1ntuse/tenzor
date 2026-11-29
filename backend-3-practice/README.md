# Backend — Задание 3. SQLAlchemy и SQLite

## Запуск
```bash
pip install -r requirements.txt
uvicorn main:app --reload
```

## Эндпоинты
- `GET /masters` — список всех мастеров из таблицы `masters`
- `GET /masters?specialization=Парикмахер` — фильтрация по специализации
- `GET /masters/{master_id}` — получение мастера по `id` (или `404 Not Found`)
