# child-drawing-ai

P0 MVP foundation for a child drawing based emotional expression support service.

## Stack

- Frontend: TypeScript, React, Vite, TailwindCSS, Zustand, React Router, TanStack Query
- Backend: TypeScript, Express, Prisma, Supabase PostgreSQL, Supabase Storage, Swagger/OpenAPI, Zod
- Testing: Vitest, React Testing Library, Supertest

## Structure

```text
child-drawing-ai/
├── frontend/
├── backend/
├── docs/
├── package.json
├── .gitignore
└── README.md
```

## Setup

```bash
npm install
cp .env.example .env
cp frontend/.env.example frontend/.env
cp backend/.env.example backend/.env
```

Update `backend/.env` with the real Supabase PostgreSQL and Storage values before database work starts.

## Run

```bash
npm run dev:frontend
npm run dev:backend
```

Frontend defaults to Vite's dev server. Backend defaults to `http://localhost:4000`.

## Validate

```bash
npm run lint
npm run test
npm run build
```

## API Envelope

Success:

```json
{
  "success": true,
  "data": {},
  "message": null
}
```

Error:

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "사용자에게 보여줄 메시지",
    "details": null
  }
}
```

## P0-T01 Scope

This task only sets the project foundation. It does not implement authentication, onboarding, child profiles, drawing sessions, canvas behavior, AI question generation, TTS, STT, or reports.
