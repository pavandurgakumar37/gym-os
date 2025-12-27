package com.gym;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Main Spring Boot Application Class
 * Gym Management System Backend
 */
@SpringBootApplication
public class GymManagementApplication {

    public static void main(String[] args) {
        SpringApplication.run(GymManagementApplication.class, args);
        System.out.println("=================================================");
        System.out.println("Gym Management System Backend Started Successfully!");
        System.out.println("API Base URL: http://localhost:8080/api");
        System.out.println("=================================================");
    }
}
