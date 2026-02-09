package com.rahat.transport.domain;

import java.util.Objects;

public class Bus extends TransportUnit {

    private int routeId;
    private int capacity;

    public Bus(int id, String plate, int routeId, int capacity) {
        super(id, plate);
        setRouteId(routeId);
        setCapacity(capacity);
    }

    public int getRouteId() {
        return routeId;
    }

    public void setRouteId(int routeId) {
        if (routeId < 0) {
            throw new IllegalArgumentException("Route ID must be >= 0");
        }
        this.routeId = routeId;
    }

    public int getCapacity() {
        return capacity;
    }

    public void setCapacity(int capacity) {
        if (capacity <= 0) {
            throw new IllegalArgumentException("Capacity must be > 0");
        }
        this.capacity = capacity;
    }

    @Override
    public String getType() {
        return "BUS";
    }

    @Override
    public String description() {
        return "Bus{id=" + getId() + ", plate='" + getPlate() + "', routeId=" + routeId + ", capacity=" + capacity + "}";
    }

    @Override
    public String toString() {
        return description();
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Bus)) return false;
        Bus bus = (Bus) o;
        return getId() == bus.getId()
                && routeId == bus.routeId
                && capacity == bus.capacity
                && Objects.equals(getPlate(), bus.getPlate());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getId(), getPlate(), routeId, capacity);
    }

    public static class Builder {
        private int id;
        private String plate;
        private int routeId;
        private int capacity;

        public Builder id(int id) {
            this.id = id;
            return this;
        }

        public Builder plate(String plate) {
            this.plate = plate;
            return this;
        }

        public Builder routeId(int routeId) {
            this.routeId = routeId;
            return this;
        }

        public Builder capacity(int capacity) {
            this.capacity = capacity;
            return this;
        }

        public Bus build() {
            return new Bus(id, plate, routeId, capacity);
        }
    }
}
