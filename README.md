# Claims Management System

A full-stack sample application for managing insurance (or expense) claims.

- Backend: Java 21 + Spring Boot 3 (Web, Data JPA, Validation, Actuator, OpenAPI, H2/PostgreSQL)
- Frontend: React 18 + TypeScript + Vite
- Database: H2 (dev) / PostgreSQL (Docker / prod-like)
- Containerization: Docker & docker-compose (multi-stage images)
- API Docs: Springdoc OpenAPI at `/swagger-ui.html`

## Project Structure
```
claims-management-system/
  pom.xml                    # Maven build (Spring Boot backend)
  src/main/java/...          # Backend source (domain, service, controller)
  src/main/resources/        # application.yml configs
  frontend/                  # React + TS frontend
  docker-compose.yml         # Multi-service orchestration (postgres, backend, frontend)
  Dockerfile                 # Backend image
  frontend/Dockerfile        # Frontend nginx image
```

## Features
- CRUD operations for Claims
- Status transitions via PATCH endpoint
- Validation & global error handling
- Enum based status filtering
- Audited timestamps (createdAt / updatedAt)
- Simple React UI to create, edit, filter claims

## Backend Endpoints (Core)
| Method | Path                    | Description                       |
|--------|-------------------------|-----------------------------------|
| POST   | /api/claims             | Create claim                      |
| GET    | /api/claims             | List claims (optional `?status=`) |
| GET    | /api/claims/{id}        | Get one                           |
| PUT    | /api/claims/{id}        | Update full claim                 |
| PATCH  | /api/claims/{id}/status | Update status only                |
| DELETE | /api/claims/{id}        | Delete claim                      |

OpenAPI JSON: `/v3/api-docs`  
Swagger UI: `/swagger-ui.html`

## Quick Start (Dev - No Docker)
### Prerequisites
- JDK 21
- Maven 3.9+
- Node.js 20+

### Run Backend (H2 in-memory)
```bash
mvn spring-boot:run
```
Backend runs on http://localhost:8080

### Run Frontend (Vite Dev Server)
```bash
cd frontend
npm install
npm run dev
```
Frontend on http://localhost:5173 (proxying `/api` to backend).

### H2 Console
Visit: http://localhost:8080/h2-console  
JDBC URL: `jdbc:h2:mem:claimsdb`  
User: `sa` (empty password)

## Run Tests
```bash
mvn test
```

## Build Production Artifacts
```bash
# Backend JAR
mvn -DskipTests package
# Frontend static build
cd frontend && npm install && npm run build
```

## Docker (Full Stack)
Ensure Docker is running, then from repository root:
```bash
docker compose build
docker compose up -d
```
Services:
- Frontend (nginx): http://localhost:3000
- Backend: http://localhost:8080
- Swagger UI: http://localhost:8080/swagger-ui.html
- Postgres: localhost:5432 (user `claims_user` / pass `claims_pass`)

Logs:
```bash
docker compose logs -f backend
```
Stop & remove containers:
```bash
docker compose down -v
```

## Environment / Profiles
- Default: H2 (dev)
- `postgres` profile (used in docker): sets PostgreSQL datasource.

To run backend locally with Postgres (if you have one running):
```bash
SPRING_PROFILES_ACTIVE=postgres mvn spring-boot:run
```
Adjust connection in `src/main/resources/application-postgres.yml` if needed.

## API Examples (curl)
```bash
# Create claim
curl -X POST http://localhost:8080/api/claims \
  -H 'Content-Type: application/json' \
  -d '{"title":"Laptop","description":"Screen damage","amount":500.25}'

# List claims
curl http://localhost:8080/api/claims

# Update status
curl -X PATCH http://localhost:8080/api/claims/1/status \
  -H 'Content-Type: application/json' \
  -d '{"status":"IN_REVIEW"}'
```

## Frontend Build (Docker Image)
The frontend Dockerfile builds the React app and serves it with nginx, proxying `/api` to the backend service name `backend` in compose.

## Health & Monitoring
- Health: `/actuator/health`
- Info (add if needed): `/actuator/info`
(You can expose more by configuring `management.endpoints.web.exposure.include`.)

## Extensibility Ideas
- Authentication / JWT
- Role-based status transitions
- File uploads (supporting attachments)
- Pagination & sorting
- Advanced filtering (date range, min amount)
- CI pipeline (GitHub Actions)

## Troubleshooting
| Issue                         | Fix                                                                   |
|-------------------------------|-----------------------------------------------------------------------|
| Frontend cannot reach API     | Ensure backend running; check proxy `/api` path; CORS in controller.  |
| Docker backend failing        | Inspect logs `docker compose logs backend`; confirm Postgres healthy. |
| H2 console refuses connection | Check JDBC URL & case sensitivity.                                    |
| Swagger 404                   | Wait for backend to start; ensure `springdoc` dependency present.     |

## License
MIT (or adapt as needed).



