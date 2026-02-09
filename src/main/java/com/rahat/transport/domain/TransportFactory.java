package com.rahat.transport.domain;

public class TransportFactory {

    private TransportFactory() {
    }

    public static TransportUnit createBus(String type, int id, String plate, int routeId, int capacity) {
        if (!"BUS".equalsIgnoreCase(type)) {
            throw new IllegalArgumentException("Unsupported transport type: " + type);
        }
        return new Bus.Builder()
                .id(id)
                .plate(plate)
                .routeId(routeId)
                .capacity(capacity)
                .build();
    }
}
