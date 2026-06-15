# TrustCore Infra — Premium Real Estate Web Platform

This is a full-stack monorepo hosting the premium real estate web portal for **TrustCore Infra** (Noida Sector 18).

## Monorepo Architecture

- `/frontend` — Next.js 14 Web Portal (Tailwind CSS, next-themes, Framer Motion)
- `/backend`  — Express.js Node API Engine (Prisma ORM, MySQL, Nodemailer, Zod)

## Quick Start Guide

### Prerequisites
- Node.js (v20 or higher)
- MySQL Database (local or remote)

### Initial Installation
From the monorepo root folder, run:
```bash
# Installs root, frontend, and backend packages
npm run install:all
```

### Configure Settings
1. Create `backend/.env` based on `backend/.env.example` (or copy root `.env.example`). Set your MySQL connection string.
2. Create `frontend/.env.local` based on `frontend/.env.example`.

### Running locally
To start both the frontend and backend services concurrently:
```bash
npm run dev
```
- Frontend will serve on `http://localhost:3000`
- Backend will listen on `http://localhost:5000`

### Database Management
To deploy or update database tables:
```bash
# Generate client
npm run prisma:generate

# Deploy migrations
npm run prisma:migrate
```

---
© 2025 TrustCore Infra. All Rights Reserved.
