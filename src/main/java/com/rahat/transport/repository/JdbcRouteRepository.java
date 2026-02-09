package com.rahat.transport.repository;

import com.rahat.transport.domain.Route;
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
public class JdbcRouteRepository implements RouteRepository {

    private final DataSource dataSource;

    public JdbcRouteRepository(DataSource dataSource) {
        this.dataSource = dataSource;
    }

    @Override
    public Route create(Route route) {
        String sql = "INSERT INTO route(name, start_point, end_point, distance_km) VALUES (?, ?, ?, ?) RETURNING id";
        try (Connection connection = dataSource.getConnection();
             PreparedStatement stmt = connection.prepareStatement(sql)) {
            stmt.setString(1, route.getName());
            stmt.setString(2, route.getStartPoint());
            stmt.setString(3, route.getEndPoint());
            stmt.setDouble(4, route.getDistanceKm());
            try (ResultSet rs = stmt.executeQuery()) {
                if (rs.next()) {
                    int id = rs.getInt(1);
                    return new Route(id, route.getName(), route.getStartPoint(), route.getEndPoint(), route.getDistanceKm());
                }
            }
            throw new DataAccessException("Failed to create route", null);
        } catch (SQLException e) {
            throw new DataAccessException("Failed to create route", e);
        }
    }

    @Override
    public Optional<Route> findById(int id) {
        String sql = "SELECT id, name, start_point, end_point, distance_km FROM route WHERE id = ?";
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
            throw new DataAccessException("Failed to fetch route", e);
        }
    }

    @Override
    public List<Route> findAll() {
        String sql = "SELECT id, name, start_point, end_point, distance_km FROM route ORDER BY id";
        try (Connection connection = dataSource.getConnection();
             PreparedStatement stmt = connection.prepareStatement(sql);
             ResultSet rs = stmt.executeQuery()) {
            List<Route> routes = new ArrayList<>();
            while (rs.next()) {
                routes.add(map(rs));
            }
            return routes;
        } catch (SQLException e) {
            throw new DataAccessException("Failed to fetch routes", e);
        }
    }

    @Override
    public Route update(int id, Route route) {
        String sql = "UPDATE route SET name = ?, start_point = ?, end_point = ?, distance_km = ? WHERE id = ?";
        try (Connection connection = dataSource.getConnection();
             PreparedStatement stmt = connection.prepareStatement(sql)) {
            stmt.setString(1, route.getName());
            stmt.setString(2, route.getStartPoint());
            stmt.setString(3, route.getEndPoint());
            stmt.setDouble(4, route.getDistanceKm());
            stmt.setInt(5, id);
            
            int rowsUpdated = stmt.executeUpdate();
            if (rowsUpdated == 0) {
                throw new DataAccessException("Failed to update route: route not found with id " + id, null);
            }

            return new Route(id, route.getName(), route.getStartPoint(), route.getEndPoint(), route.getDistanceKm());
        } catch (SQLException e) {
            throw new DataAccessException("Failed to update route", e);
        }
    }

    @Override
    public boolean delete(int id) {
        String sql = "DELETE FROM route WHERE id = ?";
        try (Connection connection = dataSource.getConnection();
             PreparedStatement stmt = connection.prepareStatement(sql)) {
            stmt.setInt(1, id);
            return stmt.executeUpdate() > 0;
        } catch (SQLException e) {
            throw new DataAccessException("Failed to delete route", e);
        }
    }

    private Route map(ResultSet rs) throws SQLException {
        return new Route(
                rs.getInt("id"),
                rs.getString("name"),
                rs.getString("start_point"),
                rs.getString("end_point"),
                rs.getDouble("distance_km")
        );
    }
}
