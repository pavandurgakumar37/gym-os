package com.gym.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.List;

import java.time.LocalDateTime;
import java.util.List;

/**
 * WorkoutPlan Model
 * Represents a workout plan for different fitness levels
 */
@Data
@Document(collection = "workoutPlans")
public class WorkoutPlan {

    @Id
    private String id;

    @Indexed
    private String level; // beginner, moderate, advanced, pro, elite, god

    private String name;

    private String description;

    private String duration;

    private Integer daysPerWeek;

    private List<WorkoutDay> schedule;

    private List<String> fitnessGoals;

    private Integer estimatedCaloriesBurn;

    private Boolean isActive;

    private String createdBy;

    private Integer difficulty;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    @Data
    public static class WorkoutDay {
        private String day;
        private String focus;
        private List<Exercise> exercises;
    }

    @Data
    public static class Exercise {
        private String id;
        private String name;
        private Integer sets;
        private String reps;
        private String restTime;
        private String description;
        private String muscleGroup;
        private String equipment;
    }
}
