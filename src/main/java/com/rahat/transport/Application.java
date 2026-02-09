package com.rahat.transport;

import com.rahat.transport.domain.Bus;
import com.rahat.transport.domain.TransportFactory;
import com.rahat.transport.domain.TransportUnit;
import com.rahat.transport.service.BusService;
import com.rahat.transport.service.TransportPlanService;
import com.rahat.transport.util.DataPool;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class Application {

    public static void main(String[] args) {
        SpringApplication.run(Application.class, args);
    }

    @Bean
    CommandLineRunner demo(BusService busService, TransportPlanService planService) {
        return args -> {
            TransportUnit unit = TransportFactory.createBus("BUS", 0, "KZ-001", 1, 45);
            planService.printPlan(unit);

            try {
                DataPool<Bus> pool = DataPool.from(busService.getAll());
                pool.filter(b -> b.getCapacity() >= 40).forEach(b ->
                        System.out.println("DataPool: " + b));
            } catch (Exception e) {
                System.out.println("DataPool demo skipped: " + e.getMessage());
            }
        };
    }
}
//http://localhost:8080/swagger-ui/index.html (firstly run your app) then open this page to test using by Swagger UI
