package com.rahat.transport.service;

import com.rahat.transport.domain.Bus;
import com.rahat.transport.domain.TransportFactory;
import com.rahat.transport.dto.BusDto;
import com.rahat.transport.exception.NotFoundException;
import com.rahat.transport.exception.ValidationException;
import com.rahat.transport.repository.BusRepository;
import com.rahat.transport.repository.RouteRepository;
import com.rahat.transport.util.DataPool;
import com.rahat.transport.util.Validator;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BusService implements Validator {

    private final BusRepository busRepository;
    private final RouteRepository routeRepository;

    public BusService(BusRepository busRepository, RouteRepository routeRepository) {
        this.busRepository = busRepository;
        this.routeRepository = routeRepository;
    }

    public Bus create(BusDto dto) {
        validate(dto);
        routeRepository.findById(dto.routeId)
                .orElseThrow(() -> new ValidationException("Route not found: " + dto.routeId));
        Bus bus = (Bus) TransportFactory.createBus("BUS", 0, dto.plate, dto.routeId, dto.capacity);
        return busRepository.create(bus);
    }

    public Bus getById(int id) {
        return busRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Bus not found: " + id));
    }

    public List<Bus> getAll() {
        return busRepository.findAll();
    }

    public Bus update(int id, BusDto dto) {
        validate(dto);
        if (!busRepository.findById(id).isPresent()) {
            throw new NotFoundException("Bus not found: " + id);
        }
        routeRepository.findById(dto.routeId)
                .orElseThrow(() -> new ValidationException("Route not found: " + dto.routeId));
        Bus bus = new Bus(id, dto.plate, dto.routeId, dto.capacity);
        return busRepository.update(id, bus);
    }

    public void delete(int id) {
        if (!busRepository.delete(id)) {
            throw new NotFoundException("Bus not found: " + id);
        }
    }

    public List<Bus> searchByRoute(int routeId) {
        DataPool<Bus> pool = DataPool.from(busRepository.findAll());
        return pool.search(bus -> bus.getRouteId() == routeId);
    }

    public List<Bus> sortByCapacity() {
        DataPool<Bus> pool = DataPool.from(busRepository.findAll());
        return pool.sort((a, b) -> Integer.compare(a.getCapacity(), b.getCapacity()));
    }

    private void validate(BusDto dto) {
        if (dto == null) {
            throw new ValidationException("Bus payload is required");
        }
        requireNonBlank(dto.plate, "plate");
        Validator.requirePositive(dto.capacity, "capacity");
        if (dto.routeId <= 0) {
            throw new ValidationException("routeId must be > 0");
        }
    }
}
