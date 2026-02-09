**Design Patterns Used**
1. Factory:
   - `TransportFactory.createBus(...)` centralizes creation of `TransportUnit` instances based on type.
   - Fits because new transport types can be added without changing calling code.

2. Builder:
   - `Bus.Builder` constructs `Bus` with readable chained calls.
   - Fits because `Bus` has multiple fields and optional/ordered parameters.
