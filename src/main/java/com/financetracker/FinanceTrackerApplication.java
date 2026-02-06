package com.financetracker;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class FinanceTrackerApplication {
    
    public static void main(String[] args) {
        SpringApplication.run(FinanceTrackerApplication.class, args);
        System.out.println("\n✅ Finance Tracker is running!");
        System.out.println("🌐 Access at: http://localhost:8081");
        System.out.println("💾 H2 Console: http://localhost:8081/h2-console");
        System.out.println("📊 API Docs: http://localhost:8081/api/expenses\n");
    }
}
