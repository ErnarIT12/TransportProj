package com.rahat.transport.service;

import com.rahat.transport.domain.Route;
import com.rahat.transport.dto.RouteDto;
import com.rahat.transport.exception.NotFoundException;
import com.rahat.transport.exception.ValidationException;
import com.rahat.transport.repository.RouteRepository;
import com.rahat.transport.util.Validator;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RouteService implements Validator {

    private final RouteRepository routeRepository;

    public RouteService(RouteRepository routeRepository) {
        this.routeRepository = routeRepository;
    }

    public Route create(RouteDto dto) {
        validate(dto);
        Route route = new Route(0, dto.name, dto.startPoint, dto.endPoint, dto.distanceKm);
        return routeRepository.create(route);
    }

    public Route getById(int id) {
        return routeRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Route not found: " + id));
    }

    public List<Route> getAll() {
        return routeRepository.findAll();
    }

    public Route update(int id, RouteDto dto) {
        validate(dto);
        if (!routeRepository.findById(id).isPresent()) {
            throw new NotFoundException("Route not found: " + id);
        }
        Route route = new Route(id, dto.name, dto.startPoint, dto.endPoint, dto.distanceKm);
        return routeRepository.update(id, route);
    }

    public void delete(int id) {
        if (!routeRepository.delete(id)) {
            throw new NotFoundException("Route not found: " + id);
        }
    }

    private void validate(RouteDto dto) {
        if (dto == null) {
            throw new ValidationException("Route payload is required");
        }
        requireNonBlank(dto.name, "name");
        requireNonBlank(dto.startPoint, "startPoint");
        requireNonBlank(dto.endPoint, "endPoint");
        if (dto.distanceKm <= 0) {
            throw new ValidationException("distanceKm must be > 0");
        }
    }
}
