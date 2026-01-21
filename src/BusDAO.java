import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class BusDAO {

    // CREATE
    public void addBus(String route) throws SQLException {
        String sql = "INSERT INTO bus(route) VALUES (?)";
        try (Connection conn = DatabaseConnection.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setString(1, route);
            ps.executeUpdate();
        }
    }

    // READ
    public List<String> getAllBuses() throws SQLException {
        List<String> buses = new ArrayList<>();
        String sql = "SELECT * FROM bus";

        try (Connection conn = DatabaseConnection.getConnection();
             Statement st = conn.createStatement();
             ResultSet rs = st.executeQuery(sql)) {

            while (rs.next()) {
                buses.add("Bus ID: " + rs.getInt("id")
                        + ", Route: " + rs.getString("route"));
            }
        }
        return buses;
    }

    // UPDATE
    public void updateBus(int id, String route) throws SQLException {
        String sql = "UPDATE bus SET route = ? WHERE id = ?";
        try (Connection conn = DatabaseConnection.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setString(1, route);
            ps.setInt(2, id);
            ps.executeUpdate();
        }
    }

    // DELETE
    public void deleteBus(int id) throws SQLException {
        String sql = "DELETE FROM bus WHERE id = ?";
        try (Connection conn = DatabaseConnection.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setInt(1, id);
            ps.executeUpdate();
        }
    }
}
