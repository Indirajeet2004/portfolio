# Gothic Portfolio Archive

A highly atmospheric, gothic-themed personal portfolio for **Indirajeet Narayan B**.

## Project Components

- **Frontend:** React + Vite + Tailwind CSS + Framer Motion + R3F.
- **Backend:** FastAPI + Pydantic + Uvicorn.
- **Storage:** Local file-system for GLB models and textures.

## Getting Started

### 1. Run the Frontend
```bash
cd frontend
npm install
npm run dev
```
The archive will be available at `http://localhost:5173`.

### 2. Run the Backend
```bash
cd backend
python -m venv venv
# Windows
.\venv\Scripts\activate
# Unix
source venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload
```
The API will be available at `http://localhost:8000`.

## Architecture
- `frontend/src/app/` — Main shell and routing.
- `frontend/src/components/` — Grouped by `layout`, `sections`, `cards`, and `ambient`.
- `backend/app/routes/` — Modular FastAPI routers for each content block.
- `storage/` — Global directory for large assets (GLBs, textures).
