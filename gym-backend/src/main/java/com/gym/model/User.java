package com.gym.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.DBRef;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * User Model
 * Represents a user in the gym management system
 */
@Data
@Document(collection = "users")
public class User {

    @Id
    private String id;

    @Indexed(unique = true)
    private String email;

    private String password;

    private String name;

    private String role; // admin, user

    private Double bodyWeight;

    private String fitnessGoal; // fat_loss, muscle_gain, skinny_to_muscular, fat_to_muscular

    private String currentLevel; // beginner, moderate, advanced, pro, elite, god

    private LocalDateTime joinedDate;

    private Integer streakDays;

    private List<String> badges;

    @DBRef
    private WorkoutPlan currentWorkoutPlan;

    @DBRef
    private DietPlan currentDietPlan;

    private Boolean isActive;

    private LocalDateTime lastLogin;

    private LocalDateTime lastWorkoutDate;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    public User() {
        this.joinedDate = LocalDateTime.now();
        this.streakDays = 0;
        this.badges = new ArrayList<>();
        this.isActive = true;
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }
}
