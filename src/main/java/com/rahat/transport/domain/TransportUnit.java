package com.rahat.transport.domain;

public abstract class TransportUnit {

    private int id;
    private String plate;

    protected TransportUnit(int id, String plate) {
        setId(id);
        setPlate(plate);
    }

    public int getId() {
        return id;
    }

    protected void setId(int id) {
        if (id < 0) {
            throw new IllegalArgumentException("ID must be >= 0");
        }
        this.id = id;
    }

    public String getPlate() {
        return plate;
    }

    public void setPlate(String plate) {
        if (plate == null || plate.trim().isEmpty()) {
            throw new IllegalArgumentException("Plate is required");
        }
        this.plate = plate.trim();
    }

    public abstract String getType();

    public abstract String description();
}
