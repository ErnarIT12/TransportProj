package com.rahat.transport.repository;

import com.rahat.transport.domain.Route;

import java.util.List;
import java.util.Optional;

public interface RouteRepository {
    Route create(Route route);
    Optional<Route> findById(int id);
    List<Route> findAll();
    Route update(int id, Route route);
    boolean delete(int id);
}
