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
 * WorkoutProgram Model
 * Represents a collection of workout plans
 */
@Data
@Document(collection = "workoutPrograms")
public class WorkoutProgram {

    @Id
    private String id;

    private String name;

    private String description;

    @Indexed
    private String category; // Complete, Athletic, Elite, Custom

    @DBRef
    private List<WorkoutPlan> plans;

    private String duration;

    private String difficulty; // beginner, moderate, advanced, pro, elite, god

    private List<String> targetAudience;

    private Boolean isActive;

    private String createdBy;

    @DBRef
    private List<User> enrolledUsers;

    private Rating rating;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    @Data
    public static class Rating {
        private Double average;
        private Integer count;

        public Rating(Double average, Integer count) {
            this.average = average;
            this.count = count;
        }
    }

    public WorkoutProgram() {
        this.plans = new ArrayList<>();
        this.enrolledUsers = new ArrayList<>();
        this.targetAudience = new ArrayList<>();
        this.rating = new Rating(0.0, 0);
        this.isActive = true;
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }
}
