-- Seed data for manual testing via Swagger (runs on every start but skips duplicates).
INSERT INTO route (name, start_point, end_point, distance_km)
SELECT 'Airport Express', 'City Center', 'International Airport', 28.3
WHERE NOT EXISTS (SELECT 1 FROM route WHERE name = 'Airport Express');

INSERT INTO route (name, start_point, end_point, distance_km)
SELECT 'Downtown Loop', 'Central Station', 'Market Square', 12.1
WHERE NOT EXISTS (SELECT 1 FROM route WHERE name = 'Downtown Loop');

INSERT INTO route (name, start_point, end_point, distance_km)
SELECT 'Suburb Connector', 'North Terminal', 'University Campus', 17.9
WHERE NOT EXISTS (SELECT 1 FROM route WHERE name = 'Suburb Connector');

INSERT INTO bus (plate, route_id, capacity)
SELECT 'BT-101', id, 52
FROM route
WHERE name = 'Airport Express'
  AND NOT EXISTS (SELECT 1 FROM bus WHERE plate = 'BT-101');

INSERT INTO bus (plate, route_id, capacity)
SELECT 'BT-213', id, 40
FROM route
WHERE name = 'Downtown Loop'
  AND NOT EXISTS (SELECT 1 FROM bus WHERE plate = 'BT-213');

INSERT INTO bus (plate, route_id, capacity)
SELECT 'BT-330', id, 35
FROM route
WHERE name = 'Suburb Connector'
  AND NOT EXISTS (SELECT 1 FROM bus WHERE plate = 'BT-330');
