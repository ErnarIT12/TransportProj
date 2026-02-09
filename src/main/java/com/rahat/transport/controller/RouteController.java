package com.rahat.transport.controller;

import com.rahat.transport.domain.Route;
import com.rahat.transport.dto.RouteDto;
import com.rahat.transport.service.RouteService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/routes")
public class RouteController {

    private final RouteService service;

    public RouteController(RouteService service) {
        this.service = service;
    }

    @GetMapping
    public List<Route> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public Route getById(@PathVariable("id") int id) {
        return service.getById(id);
    }

    @PostMapping
    public Route create(@RequestBody RouteDto dto) {
        return service.create(dto);
    }

    @PutMapping("/{id}")
    public Route update(@PathVariable("id") int id, @RequestBody RouteDto dto) {
        return service.update(id, dto);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable("id") int id) {
        service.delete(id);
    }
}
