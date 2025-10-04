# Architecture (1-page)

Data Flow
External API (OpenWeatherMap) -> Ingester (periodic job) -> MySQL weather_readings -> Backend (Express + Knex) -> WebSocket broadcasts -> Frontend (React)

API Integration & Error Handling
- Ingester reads API key from environment (.env). Uses axios with timeout and exponential backoff retry (3 attempts).
- Persistent failures are logged and do not crash the service; next tick continues (resilient).
- Secrets kept in .env and not in repo.

DB Indexing & Optimization
- `weather_readings` has indexes on `city_name` and a compound index (city_name, recorded_at) to accelerate recent range queries and groupby aggregations.
- Analytics endpoint uses SQL `MIN/MAX/AVG` with WHERE `recorded_at >= NOW() - INTERVAL 24 HOUR` grouped by city_name for server-side aggregation.

Why TypeScript
- Type safety across backend and frontend reduces runtime errors and improves refactorability and maintainability.
- Backend uses TypeScript for clearer types; frontend uses TypeScript + Redux for predictable state management.

