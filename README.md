# Job Portal Microservices

A full-stack microservice-based job portal built with a Next.js frontend and multiple Node.js/Express microservices. The repository is organized into separate backend services for authentication, job management, user profile management, job applications, and notifications, with infrastructure components managed through Docker Compose.

## 🚀 Project Overview

This project is designed as a modern microservice architecture:

- `frontend/` — Next.js 16 + React 19 application for the public UI, account pages, authentication flows, and job management.
- `services/auth/` — Authentication service with JWT login/register, file upload support, and PostgreSQL user storage.
- `services/job/` — Job service responsible for job creation, retrieval, and listing.
- `services/user/` — User profile service for secure profile retrieval and updates.
- `services/application/` — Application service managing job applications and Kafka event publishing.
- `services/notification/` — Kafka consumer service that logs notifications for job and application events.
- `docker-compose.yml` — Local infrastructure with PostgreSQL, Redis, ZooKeeper, and Kafka.

## 🏗 Architecture

```mermaid
flowchart LR
  subgraph Frontend
    FE["Next.js Frontend<br/>(URLs from frontend/.env.local)"]
  end

  subgraph Backend
    Auth["Auth Service"]
    Job["Job Service"]
    User["User Service"]
    App["Application Service"]
    Notify["Notification Service"]
  end

  subgraph Infra
    Postgres[("PostgreSQL")]
    Kafka[("Kafka")]
    Zookeeper[("Zookeeper")]
  end

  FE -->|auth requests| Auth
  FE -->|job CRUD| Job
  FE -->|profile requests| User
  FE -->|application actions| App

  Auth -->|reads/writes| Postgres
  Job -->|reads/writes| Postgres
  User -->|reads/writes| Postgres
  App -->|reads/writes| Postgres
  App -->|publishes events| Kafka
  Notify -->|consumes events| Kafka
  Kafka -->|depends on| Zookeeper
```

## 📦 Services and Responsibilities

### Frontend

- Built with Next.js 16, React 19, Tailwind CSS, and client-side authentication.
- Uses Axios to call backend microservices.
- Supports pages for login, registration, password reset, job listings, job details, recruiter dashboard, and account management.
- Uses environment variables from `frontend/.env.local`:
  - `NEXT_PUBLIC_AUTH_URL`
  - `NEXT_PUBLIC_JOB_URL`
  - `NEXT_PUBLIC_USER_URL`

### Auth Service

- Path: `services/auth/`
- Handles user registration and login
- Uses JWT for authentication
- Stores user data in PostgreSQL
- Supports file upload for resume data using Multer
- Runs on port `3001` by default

### Job Service

- Path: `services/job/`
- Manages jobs and job listing APIs
- Stores job records in PostgreSQL
- Runs on port `3002` by default

### User Service

- Path: `services/user/`
- Handles user profile retrieval and update
- Uses middleware-based authentication
- Runs on port `3003` by default

### Application Service

- Path: `services/application/`
- Manages job application workflows and application state
- Publishes Kafka events when applications are created
- Runs on port `3005` by default

### Notification Service

- Path: `services/notification/`
- Kafka consumer listening on topics like `job-posted` and `application-received`
- Logs notification events and can be extended to send emails or push notifications
- Does not expose an HTTP port; it listens to Kafka only

## 🧩 Key Stack

- Frontend: Next.js, React, TypeScript, Tailwind CSS, Axios
- Backend: Node.js, Express, TypeScript
- Database: PostgreSQL
- Messaging: Apache Kafka + ZooKeeper
- Authentication: JWT
- File upload: Multer

## ⚙️ Infrastructure

The root `docker-compose.yml` starts the infrastructure services only:

- PostgreSQL on `localhost:5434`
- Redis on `localhost:6379`
- ZooKeeper on `localhost:2181`
- Kafka on `localhost:9092`

## 📝 Supported API Endpoints

### Auth Service (`http://localhost:3001`)

- `POST /api/auth/register` — register a new user
- `POST /api/auth/login` — login and receive JWT token

### User Service (`http://localhost:3003`)

- `GET /api/user/profile` — authenticated profile fetch
- `PUT /api/user/profile` — authenticated profile update

### Job Service (`http://localhost:3002`)

- `GET /jobs` — fetch all jobs
- `GET /jobs/:id` — fetch a single job
- `POST /jobs` — create a new job

### Application Service (`http://localhost:3005`)

- `POST /applications` — apply for a job
- `GET /jobs/:id/applications` — fetch applications for a job
- `GET /my-applications/:userId` — fetch applications for a user
- `PUT /applications/:id` — update application status

### Notification Service

- Kafka topics:
  - `job-posted`
  - `application-received`

## 🛠 Local Setup

### 1. Start infrastructure

```bash
cd "c:\Users\pyans\Downloads\Microservice Job Portal Source code\job-portal"
docker compose up -d
```

### 2. Install dependencies

```bash
cd frontend && npm install
cd ..\services\auth && npm install
cd ..\job && npm install
cd ..\user && npm install
cd ..\application && npm install
cd ..\notification && npm install
```

### 3. Configure `.env`

Each service should have a `.env` file with values similar to:

```bash
DB_USER=user
DB_HOST=localhost
DB_NAME=jobx_db
DB_PASSWORD=password
DB_PORT=5434
JWT_SECRET=your_jwt_secret
KAFKA_BROKER=localhost:9092
```

### 4. Start services

Run each service in its directory:

```bash
npm run dev
```

For the frontend:

```bash
cd frontend
npm run dev
```

## ✅ Recommended Start Order

1. `docker compose up -d`
2. `services/auth`
3. `services/job`
4. `services/user`
5. `services/application`
6. `services/notification`
7. `frontend`

## 🔧 Notes and Improvements

- The frontend uses direct service URLs via env vars, so it is easy to swap service hosts.
- The notification service is currently a Kafka consumer that logs events. It can be extended to send real emails or push notifications.
- The project can be upgraded with a central API gateway, service discovery, or OAuth provider.
- In production, migrate database schema changes from inline table creation to proper migrations.

## 💡 Useful Tips

- Verify Kafka is reachable on `localhost:9092`
- Verify PostgreSQL is accessible on `localhost:5434`
- Confirm frontend env vars in `frontend/.env.local`
- Inspect logs for each service when debugging startup issues

## 📌 Directory Summary

- `frontend/` — UI and client logic
- `services/auth/` — login/register, JWT, user creation
- `services/job/` — job CRUD endpoints
- `services/user/` — profile management
- `services/application/` — application lifecycle + Kafka events
- `services/notification/` — event notifications consumer
- `docker-compose.yml` — local dev infra

---
