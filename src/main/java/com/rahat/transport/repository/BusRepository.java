package com.rahat.transport.repository;

import com.rahat.transport.domain.Bus;

import java.util.List;
import java.util.Optional;

public interface BusRepository {
    Bus create(Bus bus);
    Optional<Bus> findById(int id);
    List<Bus> findAll();
    Bus update(int id, Bus bus);
    boolean delete(int id);
}
