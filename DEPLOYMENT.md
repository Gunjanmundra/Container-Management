# Free Deployment Guide

## Architecture

- Frontend: Render Static Site
- Backend: Render Web Service
- PostgreSQL: Supabase

## Backend environment variables

Set these in the Render backend service:

```text
APP_NAME=Container Management API
API_V1_PREFIX=/api/v1
DATABASE_URL=<Supabase Session Pooler connection string>
SECRET_KEY=<long random secret>
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60
CORS_ORIGINS=<Render frontend URL>
ADMIN_EMAIL=<admin email>
ADMIN_PASSWORD=<strong admin password>
```

The backend start command runs migrations and seeds the initial admin user before starting Uvicorn:

```text
alembic upgrade head && python -m app.seeders.seed && uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

## Frontend environment variable

Set this in the Render frontend service after the backend URL is known:

```text
NEXT_PUBLIC_API_URL=https://<backend-service>.onrender.com/api/v1
```

## Local development

Copy `backend/.env.example` to `backend/.env` and `frontend/.env.example` to `frontend/.env.local`, then replace the values for your local database and API.

## Important

Never commit real `.env` files, database passwords, JWT secrets, or the production admin password.
