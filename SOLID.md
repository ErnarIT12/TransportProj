**SOLID Refactor (Before/After)**
Before:
- `Main` talked directly to JDBC (`BusDAO`) and UI/menu logic lived in the same class.
- Business rules and data access were tightly coupled, so changing storage or adding validation required edits in multiple places.

After:
- `BusService` depends on the `BusRepository` interface (DIP). JDBC is in `JdbcBusRepository`.
- Responsibilities are split: controllers handle HTTP, services handle business rules, repositories handle DB (SRP).

Result:
- Swapping JDBC for an in-memory repo or mock tests requires only binding a different `BusRepository` implementation.
- Validation and search/sort logic lives in services without touching database code.
