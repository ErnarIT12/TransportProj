package com.rahat.transport.service;

import com.rahat.transport.domain.Bus;
import com.rahat.transport.domain.Route;
import com.rahat.transport.dto.DashboardMetrics;
import com.rahat.transport.repository.BusRepository;
import com.rahat.transport.repository.RouteRepository;
import com.rahat.transport.util.DataPool;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class DashboardService {

    private final RouteRepository routeRepository;
    private final BusRepository busRepository;

    public DashboardService(RouteRepository routeRepository, BusRepository busRepository) {
        this.routeRepository = routeRepository;
        this.busRepository = busRepository;
    }

    public DashboardMetrics collect() {
        List<Route> routes = routeRepository.findAll();
        List<Bus> buses = busRepository.findAll();
        Map<Integer, List<Bus>> busesByRoute = buses.stream()
                .collect(Collectors.groupingBy(Bus::getRouteId));

        List<DashboardMetrics.RouteLoad> routeLoads = routes.stream()
                .map(route -> buildRouteLoad(route, busesByRoute))
                .collect(Collectors.toList());

        DashboardMetrics.RouteLoad busiest = routeLoads.stream()
                .max(Comparator.comparingInt(DashboardMetrics.RouteLoad::getBusCount)
                        .thenComparingDouble(DashboardMetrics.RouteLoad::getAverageCapacity))
                .orElse(null);

        DataPool<Bus> pool = DataPool.from(buses);
        List<String> topBusPlates = pool.sort(Comparator.comparingInt(Bus::getCapacity).reversed())
                .stream()
                .limit(3)
                .map(Bus::getPlate)
                .collect(Collectors.toList());

        return new DashboardMetrics(
                routes.size(),
                buses.size(),
                averageCapacity(buses),
                busiest,
                routeLoads,
                topBusPlates
        );
    }

    private DashboardMetrics.RouteLoad buildRouteLoad(Route route, Map<Integer, List<Bus>> busesByRoute) {
        List<Bus> buses = busesByRoute.getOrDefault(route.getId(), Collections.emptyList());
        double avgCapacity = buses.stream()
                .mapToInt(Bus::getCapacity)
                .average()
                .orElse(0);
        return new DashboardMetrics.RouteLoad(route.getName(), buses.size(), avgCapacity);
    }

    private double averageCapacity(List<Bus> buses) {
        return buses.stream()
                .mapToInt(Bus::getCapacity)
                .average()
                .orElse(0);
    }
}
