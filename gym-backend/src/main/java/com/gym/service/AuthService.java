package com.gym.service;

import com.gym.model.User;
import com.gym.repository.UserRepository;
import com.gym.security.JwtUtil;
import org.mindrot.jbcrypt.BCrypt;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

/**
 * Authentication Service
 * Handles user authentication and registration
 */
@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtil jwtUtil;

    /**
     * Register a new user
     */
    public User register(String email, String password, String name, Double bodyWeight, String fitnessGoal) {
        // Check if user already exists
        if (userRepository.existsByEmail(email)) {
            throw new RuntimeException("User with this email already exists");
        }

        // Create new user
        User user = new User();
        user.setEmail(email);
        user.setPassword(BCrypt.hashpw(password, BCrypt.gensalt()));
        user.setName(name);
        user.setBodyWeight(bodyWeight);
        user.setFitnessGoal(fitnessGoal);
        user.setRole("user");
        user.setCurrentLevel("beginner");
        user.setJoinedDate(LocalDateTime.now());
        user.setStreakDays(0);
        user.setIsActive(true);

        return userRepository.save(user);
    }

    /**
     * Authenticate user and generate JWT token
     */
    public Map<String, Object> login(String email, String password) {
        Optional<User> userOptional = userRepository.findByEmail(email);

        if (userOptional.isEmpty()) {
            throw new RuntimeException("Invalid email or password");
        }

        User user = userOptional.get();

        if (!BCrypt.checkpw(password, user.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        if (!user.getIsActive()) {
            throw new RuntimeException("Account is inactive");
        }

        // Update last login
        user.setLastLogin(LocalDateTime.now());
        userRepository.save(user);

        // Generate JWT token
        String token = jwtUtil.generateToken(user.getEmail(), user.getRole(), user.getId());

        Map<String, Object> response = new HashMap<>();
        response.put("token", token);
        response.put("user", sanitizeUser(user));

        return response;
    }

    /**
     * Get user by ID
     */
    public User getUserById(String userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    /**
     * Update user profile
     */
    public User updateProfile(String userId, String name, Double bodyWeight, String fitnessGoal) {
        User user = getUserById(userId);
        
        if (name != null && !name.isEmpty()) {
            user.setName(name);
        }
        if (bodyWeight != null) {
            user.setBodyWeight(bodyWeight);
        }
        if (fitnessGoal != null && !fitnessGoal.isEmpty()) {
            user.setFitnessGoal(fitnessGoal);
        }
        
        user.setUpdatedAt(LocalDateTime.now());
        return userRepository.save(user);
    }

    /**
     * Update user streak
     */
    public User updateStreak(String userId) {
        User user = getUserById(userId);
        
        LocalDateTime today = LocalDateTime.now().withHour(0).withMinute(0).withSecond(0);
        LocalDateTime lastWorkoutDate = user.getLastWorkoutDate();
        
        if (lastWorkoutDate != null) {
            lastWorkoutDate = lastWorkoutDate.withHour(0).withMinute(0).withSecond(0);
            
            if (today.minusDays(1).isEqual(lastWorkoutDate)) {
                // Consecutive day
                user.setStreakDays(user.getStreakDays() + 1);
            } else if (today.isAfter(lastWorkoutDate) && !today.isEqual(lastWorkoutDate)) {
                // Streak broken
                user.setStreakDays(1);
            }
        } else {
            // First workout
            user.setStreakDays(1);
        }
        
        user.setLastWorkoutDate(LocalDateTime.now());
        return userRepository.save(user);
    }

    /**
     * Add badge to user
     */
    public User addBadge(String userId, String badgeId) {
        User user = getUserById(userId);
        
        if (!user.getBadges().contains(badgeId)) {
            user.getBadges().add(badgeId);
            user.setUpdatedAt(LocalDateTime.now());
            return userRepository.save(user);
        }
        
        return user;
    }

    /**
     * Update user level
     */
    public User updateLevel(String userId, String newLevel) {
        User user = getUserById(userId);
        user.setCurrentLevel(newLevel);
        user.setUpdatedAt(LocalDateTime.now());
        return userRepository.save(user);
    }

    /**
     * Sanitize user data (remove password)
     */
    private Map<String, Object> sanitizeUser(User user) {
        Map<String, Object> sanitizedUser = new HashMap<>();
        sanitizedUser.put("id", user.getId());
        sanitizedUser.put("email", user.getEmail());
        sanitizedUser.put("name", user.getName());
        sanitizedUser.put("role", user.getRole());
        sanitizedUser.put("bodyWeight", user.getBodyWeight());
        sanitizedUser.put("fitnessGoal", user.getFitnessGoal());
        sanitizedUser.put("currentLevel", user.getCurrentLevel());
        sanitizedUser.put("joinedDate", user.getJoinedDate());
        sanitizedUser.put("streakDays", user.getStreakDays());
        sanitizedUser.put("badges", user.getBadges());
        return sanitizedUser;
    }
}
