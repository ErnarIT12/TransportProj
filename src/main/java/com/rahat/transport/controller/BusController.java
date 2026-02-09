package com.rahat.transport.controller;

import com.rahat.transport.domain.Bus;
import com.rahat.transport.dto.BusDto;
import com.rahat.transport.service.BusService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/buses")
public class BusController {

    private final BusService service;

    public BusController(BusService service) {
        this.service = service;
    }

    @GetMapping
    public List<Bus> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public Bus getById(@PathVariable("id") int id) {
        return service.getById(id);
    }

    @GetMapping("/search")
    public List<Bus> search(@RequestParam("routeId") int routeId) {
        return service.searchByRoute(routeId);
    }

    @GetMapping("/sorted")
    public List<Bus> sorted() {
        return service.sortByCapacity();
    }

    @PostMapping
    public Bus create(@RequestBody BusDto dto) {
        return service.create(dto);
    }

    @PutMapping("/{id}")
    public Bus update(@PathVariable("id") int id, @RequestBody BusDto dto) {
        return service.update(id, dto);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable("id") int id) {
        service.delete(id);
    }
}
