package com.rahat.transport.repository;

import com.rahat.transport.domain.Bus;
import com.rahat.transport.exception.DataAccessException;
import org.springframework.stereotype.Repository;

import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Repository
public class JdbcBusRepository implements BusRepository {

    private final DataSource dataSource;

    public JdbcBusRepository(DataSource dataSource) {
        this.dataSource = dataSource;
    }

    @Override
    public Bus create(Bus bus) {
        String sql = "INSERT INTO bus(plate, route_id, capacity) VALUES (?, ?, ?) RETURNING id";
        try (Connection connection = dataSource.getConnection();
             PreparedStatement stmt = connection.prepareStatement(sql)) {
            stmt.setString(1, bus.getPlate());
            stmt.setInt(2, bus.getRouteId());
            stmt.setInt(3, bus.getCapacity());
            try (ResultSet rs = stmt.executeQuery()) {
                if (rs.next()) {
                    int id = rs.getInt(1);
                    return new Bus(id, bus.getPlate(), bus.getRouteId(), bus.getCapacity());
                }
            }
            throw new DataAccessException("Failed to create bus", null);
        } catch (SQLException e) {
            throw new DataAccessException("Failed to create bus", e);
        }
    }

    @Override
    public Optional<Bus> findById(int id) {
        String sql = "SELECT id, plate, route_id, capacity FROM bus WHERE id = ?";
        try (Connection connection = dataSource.getConnection();
             PreparedStatement stmt = connection.prepareStatement(sql)) {
            stmt.setInt(1, id);
            try (ResultSet rs = stmt.executeQuery()) {
                if (rs.next()) {
                    return Optional.of(map(rs));
                }
                return Optional.empty();
            }
        } catch (SQLException e) {
            throw new DataAccessException("Failed to fetch bus", e);
        }
    }

    @Override
    public List<Bus> findAll() {
        String sql = "SELECT id, plate, route_id, capacity FROM bus ORDER BY id";
        try (Connection connection = dataSource.getConnection();
             PreparedStatement stmt = connection.prepareStatement(sql);
             ResultSet rs = stmt.executeQuery()) {
            List<Bus> buses = new ArrayList<>();
            while (rs.next()) {
                buses.add(map(rs));
            }
            return buses;
        } catch (SQLException e) {
            throw new DataAccessException("Failed to fetch buses", e);
        }
    }

    @Override
    public Bus update(int id, Bus bus) {
        String sql = "UPDATE bus SET plate = ?, route_id = ?, capacity = ? WHERE id = ?";
        try (Connection connection = dataSource.getConnection();
             PreparedStatement stmt = connection.prepareStatement(sql)) {
            stmt.setString(1, bus.getPlate());
            stmt.setInt(2, bus.getRouteId());
            stmt.setInt(3, bus.getCapacity());
            stmt.setInt(4, id);
            
            int rowsUpdated = stmt.executeUpdate();
            if (rowsUpdated == 0) {
                throw new DataAccessException("Failed to update bus: bus not found with id " + id, null);
            }

            return new Bus(id, bus.getPlate(), bus.getRouteId(), bus.getCapacity());
        } catch (SQLException e) {
            throw new DataAccessException("Failed to update bus", e);
        }
    }

    @Override
    public boolean delete(int id) {
        String sql = "DELETE FROM bus WHERE id = ?";
        try (Connection connection = dataSource.getConnection();
             PreparedStatement stmt = connection.prepareStatement(sql)) {
            stmt.setInt(1, id);
            return stmt.executeUpdate() > 0;
        } catch (SQLException e) {
            throw new DataAccessException("Failed to delete bus", e);
        }
    }

    private Bus map(ResultSet rs) throws SQLException {
        return new Bus(
                rs.getInt("id"),
                rs.getString("plate"),
                rs.getInt("route_id"),
                rs.getInt("capacity")
        );
    }
}
