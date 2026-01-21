import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        // ======================
        // OOP DEMONSTRATION PART
        // ======================

        System.out.println("=== OOP PART ===");

        Bus bus1 = new Bus(1, "City Center");
        Bus bus2 = new Bus(2, "University");
        Bus bus3 = new Bus(3, "City Center");

        Commuter commuter = new Commuter("Ali", "Monthly");
        commuter.setTicket("Student");

        TransportService service =
                new TransportService("Morning", bus1, commuter);

        service.showService();

        // Polymorphism
        Transport transport = bus1;
        transport.show();

        // Data pool
        List<Bus> buses = new ArrayList<>();
        buses.add(bus1);
        buses.add(bus2);
        buses.add(bus3);

        // Filtering
        System.out.println("\nFiltered (City Center):");
        buses.stream()
                .filter(b -> b.getRoute().equals("City Center"))
                .forEach(System.out::println);

        // Searching
        Bus found = buses.stream()
                .filter(b -> b.getId() == 2)
                .findFirst()
                .orElse(null);

        System.out.println("\nFound bus: " + found);

        // Sorting
        System.out.println("\nSorted by ID:");
        buses.sort(Comparator.comparingInt(Bus::getId));
        buses.forEach(System.out::println);

        // equals
        System.out.println("\nEquals check:");
        System.out.println(bus1.equals(bus3));

        // ======================
        // DATABASE + MENU PART
        // ======================

        BusDAO busDAO = new BusDAO();
        Scanner scanner = new Scanner(System.in);

        while (true) {
            System.out.println("\n=== DATABASE MENU ===");
            System.out.println("1. Add bus");
            System.out.println("2. Show all buses");
            System.out.println("3. Update bus route");
            System.out.println("4. Delete bus");
            System.out.println("0. Exit");
            System.out.print("Choose option: ");

            int choice = scanner.nextInt();
            scanner.nextLine(); // clear buffer

            try {
                switch (choice) {
                    case 1:
                        System.out.print("Enter route: ");
                        String route = scanner.nextLine();
                        busDAO.addBus(route);
                        System.out.println("Bus added successfully!");
                        break;

                    case 2:
                        System.out.println("\nAll buses:");
                        busDAO.getAllBuses().forEach(System.out::println);
                        break;

                    case 3:
                        System.out.print("Enter bus ID: ");
                        int updateId = scanner.nextInt();
                        scanner.nextLine();
                        System.out.print("Enter new route: ");
                        String newRoute = scanner.nextLine();
                        busDAO.updateBus(updateId, newRoute);
                        System.out.println("Bus updated!");
                        break;

                    case 4:
                        System.out.print("Enter bus ID to delete: ");
                        int deleteId = scanner.nextInt();
                        busDAO.deleteBus(deleteId);
                        System.out.println("Bus deleted!");
                        break;

                    case 0:
                        System.out.println("Program finished.");
                        return;

                    default:
                        System.out.println("Invalid option!");
                }
            } catch (Exception e) {
                System.out.println("Database error: " + e.getMessage());
            }
        }
    }
}

