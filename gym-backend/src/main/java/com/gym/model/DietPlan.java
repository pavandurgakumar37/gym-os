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
 * DietPlan Model
 * Represents a diet plan based on body weight and fitness goals
 */
@Data
@Document(collection = "dietPlans")
public class DietPlan {

    @Id
    private String id;

    private String bodyWeightRange;

    @Indexed
    private String fitnessGoal; // fat_loss, muscle_gain, skinny_to_muscular, fat_to_muscular

    private Integer dailyCalories;

    private MacroSplit macroSplit;

    private List<Meal> meals;

    private String hydration;

    private List<String> supplements;

    private List<String> tips;

    private Boolean isActive;

    private String createdBy;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    @Data
    public static class MacroSplit {
        private Integer protein;
        private Integer carbs;
        private Integer fats;
    }

    @Data
    public static class Meal {
        private String id;
        private String name;
        private List<String> foods;
        private Integer calories;
        private Integer protein;
        private Integer carbs;
        private Integer fats;
        private String timing;
    }
}
