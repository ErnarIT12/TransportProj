package com.rahat.transport.dto;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Objects;

public class DashboardMetrics {

    private int routeCount;
    private int busCount;
    private double averageCapacity;
    private RouteLoad busiestRoute;
    private List<RouteLoad> routeLoads;
    private List<String> topBusPlates;

    public DashboardMetrics(int routeCount,
                            int busCount,
                            double averageCapacity,
                            RouteLoad busiestRoute,
                            List<RouteLoad> routeLoads,
                            List<String> topBusPlates) {
        this.routeCount = routeCount;
        this.busCount = busCount;
        this.averageCapacity = averageCapacity;
        this.busiestRoute = busiestRoute;
        this.routeLoads = Collections.unmodifiableList(new ArrayList<>(routeLoads));
        this.topBusPlates = Collections.unmodifiableList(new ArrayList<>(topBusPlates));
    }

    public int getRouteCount() {
        return routeCount;
    }

    public void setRouteCount(int routeCount) {
        if (routeCount < 0) {
            throw new IllegalArgumentException("routeCount must be >= 0");
        }
        this.routeCount = routeCount;
    }

    public int getBusCount() {
        return busCount;
    }

    public void setBusCount(int busCount) {
        if (busCount < 0) {
            throw new IllegalArgumentException("busCount must be >= 0");
        }
        this.busCount = busCount;
    }

    public double getAverageCapacity() {
        return averageCapacity;
    }

    public void setAverageCapacity(double averageCapacity) {
        if (averageCapacity < 0) {
            throw new IllegalArgumentException("averageCapacity must be >= 0");
        }
        this.averageCapacity = averageCapacity;
    }

    public RouteLoad getBusiestRoute() {
        return busiestRoute;
    }

    public void setBusiestRoute(RouteLoad busiestRoute) {
        this.busiestRoute = busiestRoute;
    }

    public List<RouteLoad> getRouteLoads() {
        return routeLoads;
    }

    public List<String> getTopBusPlates() {
        return topBusPlates;
    }

    @Override
    public String toString() {
        return "DashboardMetrics{" +
                "routeCount=" + routeCount +
                ", busCount=" + busCount +
                ", averageCapacity=" + averageCapacity +
                ", busiestRoute=" + busiestRoute +
                ", routeLoads=" + routeLoads +
                ", topBusPlates=" + topBusPlates +
                '}';
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof DashboardMetrics)) return false;
        DashboardMetrics that = (DashboardMetrics) o;
        return routeCount == that.routeCount &&
                busCount == that.busCount &&
                Double.compare(that.averageCapacity, averageCapacity) == 0 &&
                Objects.equals(busiestRoute, that.busiestRoute) &&
                Objects.equals(routeLoads, that.routeLoads) &&
                Objects.equals(topBusPlates, that.topBusPlates);
    }

    @Override
    public int hashCode() {
        return Objects.hash(routeCount, busCount, averageCapacity, busiestRoute, routeLoads, topBusPlates);
    }

    public static class RouteLoad {
        private final String routeName;
        private final int busCount;
        private final double averageCapacity;

        public RouteLoad(String routeName, int busCount, double averageCapacity) {
            this.routeName = routeName;
            this.busCount = busCount;
            this.averageCapacity = averageCapacity;
        }

        public String getRouteName() {
            return routeName;
        }

        public int getBusCount() {
            return busCount;
        }

        public double getAverageCapacity() {
            return averageCapacity;
        }

        @Override
        public String toString() {
            return "RouteLoad{" +
                    "routeName='" + routeName + '\'' +
                    ", busCount=" + busCount +
                    ", averageCapacity=" + averageCapacity +
                    '}';
        }

        @Override
        public boolean equals(Object o) {
            if (this == o) return true;
            if (!(o instanceof RouteLoad)) return false;
            RouteLoad routeLoad = (RouteLoad) o;
            return busCount == routeLoad.busCount &&
                    Double.compare(routeLoad.averageCapacity, averageCapacity) == 0 &&
                    Objects.equals(routeName, routeLoad.routeName);
        }

        @Override
        public int hashCode() {
            return Objects.hash(routeName, busCount, averageCapacity);
        }
    }
}
