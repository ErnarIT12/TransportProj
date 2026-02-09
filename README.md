# RahatTransport

Java REST API + PostgreSQL + simple frontend.

## Setup
1. Create DB and tables:
   - Create database `transport_db` in PostgreSQL.
   - Run `src/main/resources/schema.sql`.
2. Configure env vars if needed:
   - `DB_URL` (default `jdbc:postgresql://localhost:5432/transport_db`)
   - `DB_USER` (default `postgres`)
   - `DB_PASSWORD` (default `hinifi51`)
   - `APP_PORT` (default `8080`)

## Run
```bash
mvn -q -DskipTests package
java -jar target/transport-1.0-SNAPSHOT.jar
```

Open:
- Frontend: `http://localhost:8080`
- Swagger UI: `http://localhost:8080/swagger-ui/index.html`
- OpenAPI JSON: `http://localhost:8080/v3/api-docs`

## REST API
- `GET /api/health`
- `GET /api/routes`
- `POST /api/routes`
- `PUT /api/routes/:id`
- `DELETE /api/routes/:id`
- `GET /api/buses`
- `POST /api/buses`
- `PUT /api/buses/:id`
- `DELETE /api/buses/:id`
- `GET /api/buses/search?routeId=1`
- `GET /api/buses/sorted`

## Frontend (React dashboard)

1. `cd frontend`
2. `npm install` (only needed once after cloning)
3. `npm run dev`

The dev server proxies `/api` calls to the Spring Boot backend (default port 8080). The UI is served at `http://localhost:5173` in dev mode and pushes data through the new `/api/dashboard` endpoint.

## Additional API endpoints

- `GET /api/dashboard` — exposes aggregated route/bus metrics consumed by the React UI.
