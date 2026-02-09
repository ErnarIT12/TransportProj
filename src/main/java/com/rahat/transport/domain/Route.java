package com.rahat.transport.domain;

import java.util.Objects;

public class Route {

    private int id;
    private String name;
    private String startPoint;
    private String endPoint;
    private double distanceKm;

    public Route(int id, String name, String startPoint, String endPoint, double distanceKm) {
        this.id = id;
        setName(name);
        setStartPoint(startPoint);
        setEndPoint(endPoint);
        setDistanceKm(distanceKm);
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        if (id < 0) {
            throw new IllegalArgumentException("Route ID must be >= 0");
        }
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        if (name == null || name.trim().isEmpty()) {
            throw new IllegalArgumentException("Route name is required");
        }
        this.name = name.trim();
    }

    public String getStartPoint() {
        return startPoint;
    }

    public void setStartPoint(String startPoint) {
        if (startPoint == null || startPoint.trim().isEmpty()) {
            throw new IllegalArgumentException("Start point is required");
        }
        this.startPoint = startPoint.trim();
    }

    public String getEndPoint() {
        return endPoint;
    }

    public void setEndPoint(String endPoint) {
        if (endPoint == null || endPoint.trim().isEmpty()) {
            throw new IllegalArgumentException("End point is required");
        }
        this.endPoint = endPoint.trim();
    }

    public double getDistanceKm() {
        return distanceKm;
    }

    public void setDistanceKm(double distanceKm) {
        if (distanceKm <= 0) {
            throw new IllegalArgumentException("Distance must be > 0");
        }
        this.distanceKm = distanceKm;
    }

    @Override
    public String toString() {
        return "Route{id=" + id + ", name='" + name + "', start='" + startPoint
                + "', end='" + endPoint + "', distanceKm=" + distanceKm + "}";
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Route)) return false;
        Route route = (Route) o;
        return id == route.id
                && Double.compare(route.distanceKm, distanceKm) == 0
                && Objects.equals(name, route.name)
                && Objects.equals(startPoint, route.startPoint)
                && Objects.equals(endPoint, route.endPoint);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, name, startPoint, endPoint, distanceKm);
    }
}
