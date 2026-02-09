package com.rahat.transport.service;

import com.rahat.transport.domain.TransportUnit;
import org.springframework.stereotype.Service;

@Service
public class TransportPlanService {

    public void printPlan(TransportUnit unit) {
        System.out.println("Plan for " + unit.getType() + ": " + unit.description());
    }
}
