package com.gym.controller;

import com.gym.model.User;
import com.gym.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * Authentication Controller
 * Handles user authentication and registration endpoints
 */
@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private AuthService authService;

    /**
     * Register a new user
     */
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, Object> userData) {
        try {
            String email = (String) userData.get("email");
            String password = (String) userData.get("password");
            String name = (String) userData.get("name");
            Double bodyWeight = userData.get("bodyWeight") != null ? 
                Double.valueOf(userData.get("bodyWeight").toString()) : null;
            String fitnessGoal = (String) userData.get("fitnessGoal");

            User user = authService.register(email, password, name, bodyWeight, fitnessGoal);
            return ResponseEntity.ok(user);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /**
     * Login user
     */
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        try {
            String email = credentials.get("email");
            String password = credentials.get("password");

            Map<String, Object> response = authService.login(email, password);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /**
     * Get user profile
     */
    @GetMapping("/user/{userId}")
    public ResponseEntity<?> getUserProfile(@PathVariable String userId) {
        try {
            User user = authService.getUserById(userId);
            return ResponseEntity.ok(user);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /**
     * Update user profile
     */
    @PutMapping("/user/profile")
    public ResponseEntity<?> updateProfile(
            @RequestHeader("Authorization") String authorization,
            @RequestBody Map<String, Object> userData) {
        try {
            // Extract user ID from token (simplified for demo)
            String userId = "extracted-from-token";
            
            String name = (String) userData.get("name");
            Double bodyWeight = userData.get("bodyWeight") != null ? 
                Double.valueOf(userData.get("bodyWeight").toString()) : null;
            String fitnessGoal = (String) userData.get("fitnessGoal");

            User user = authService.updateProfile(userId, name, bodyWeight, fitnessGoal);
            return ResponseEntity.ok(user);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /**
     * Update user streak
     */
    @PostMapping("/user/streak")
    public ResponseEntity<?> updateStreak(
            @RequestHeader("Authorization") String authorization) {
        try {
            String userId = "extracted-from-token";
            User user = authService.updateStreak(userId);
            return ResponseEntity.ok(user);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /**
     * Add badge to user
     */
    @PostMapping("/user/badge")
    public ResponseEntity<?> addBadge(
            @RequestHeader("Authorization") String authorization,
            @RequestBody Map<String, String> badgeData) {
        try {
            String userId = "extracted-from-token";
            String badgeId = badgeData.get("badgeId");
            
            User user = authService.addBadge(userId, badgeId);
            return ResponseEntity.ok(user);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /**
     * Update user level
     */
    @PostMapping("/user/level")
    public ResponseEntity<?> updateLevel(
            @RequestHeader("Authorization") String authorization,
            @RequestBody Map<String, String> levelData) {
        try {
            String userId = "extracted-from-token";
            String newLevel = levelData.get("level");
            
            User user = authService.updateLevel(userId, newLevel);
            return ResponseEntity.ok(user);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
