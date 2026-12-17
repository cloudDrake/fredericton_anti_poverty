# Frederericton Anti-Poverty Organization

## Django + React starter

A full-stack starter with Django and PostgreSQL on the server side, and React,
TypeScript, Tailwind CSS, and shadcn/ui on the UI side.

## Requirements

- Python 3.10+
- Node.js 20+
- Docker Compose (for PostgreSQL)

## Start PostgreSQL

```sh
cp .env.example .env
docker compose up -d db
```

The database defaults in `.env.example` are for local development only.

## Start the server

```sh
cd server
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

The API health endpoint is available at <http://127.0.0.1:8000/api/health/>.

Run the Django tests with pytest:

```sh
cd server
pytest
```

## Start the UI

In another terminal:

```sh
cd ui
npm install
npm run dev
```

The Vite development server proxies `/api` requests to Django.

## Project layout

- `server/` — Django project and API app
- `ui/` — React application and shadcn/ui-compatible components
- `docker-compose.yml` — local PostgreSQL service

Add shadcn/ui components from the `ui/` directory with the shadcn CLI, for
example: `npx shadcn@latest add card`.
