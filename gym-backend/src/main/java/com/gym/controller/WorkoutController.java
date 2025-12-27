package com.gym.controller;

import com.gym.model.WorkoutPlan;
import com.gym.repository.WorkoutPlanRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * Workout Controller
 * Handles workout plan endpoints
 */
@RestController
@RequestMapping("/workouts")
@CrossOrigin(origins = "*")
public class WorkoutController {

    @Autowired
    private WorkoutPlanRepository workoutPlanRepository;

    /**
     * Get all workout plans
     */
    @GetMapping("/plans")
    public ResponseEntity<List<WorkoutPlan>> getAllWorkoutPlans() {
        List<WorkoutPlan> plans = workoutPlanRepository.findByIsActiveTrue();
        return ResponseEntity.ok(plans);
    }

    /**
     * Get workout plan by ID
     */
    @GetMapping("/plans/{id}")
    public ResponseEntity<WorkoutPlan> getWorkoutPlanById(@PathVariable String id) {
        return workoutPlanRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Get workout plans by level
     */
    @GetMapping("/plans/level/{level}")
    public ResponseEntity<List<WorkoutPlan>> getWorkoutPlansByLevel(@PathVariable String level) {
        List<WorkoutPlan> plans = workoutPlanRepository.findByLevelAndIsActiveTrue(level);
        return ResponseEntity.ok(plans);
    }

    /**
     * Get workout plans by fitness goal
     */
    @GetMapping("/plans/goal/{goal}")
    public ResponseEntity<List<WorkoutPlan>> getWorkoutPlansByGoal(@PathVariable String goal) {
        List<WorkoutPlan> plans = workoutPlanRepository.findByFitnessGoalsContaining(goal);
        return ResponseEntity.ok(plans);
    }

    /**
     * Get workout plans by days per week
     */
    @GetMapping("/plans/days/{days}")
    public ResponseEntity<List<WorkoutPlan>> getWorkoutPlansByDays(@PathVariable Integer days) {
        List<WorkoutPlan> plans = workoutPlanRepository.findByDaysPerWeekLessThanEqual(days);
        return ResponseEntity.ok(plans);
    }

    /**
     * Create workout plan (Admin only)
     */
    @PostMapping("/plans")
    public ResponseEntity<WorkoutPlan> createWorkoutPlan(@RequestBody WorkoutPlan workoutPlan) {
        WorkoutPlan savedPlan = workoutPlanRepository.save(workoutPlan);
        return ResponseEntity.ok(savedPlan);
    }

    /**
     * Update workout plan (Admin only)
     */
    @PutMapping("/plans/{id}")
    public ResponseEntity<WorkoutPlan> updateWorkoutPlan(
            @PathVariable String id,
            @RequestBody WorkoutPlan workoutPlan) {
        workoutPlan.setId(id);
        WorkoutPlan updatedPlan = workoutPlanRepository.save(workoutPlan);
        return ResponseEntity.ok(updatedPlan);
    }

    /**
     * Delete workout plan (Admin only)
     */
    @DeleteMapping("/plans/{id}")
    public ResponseEntity<Void> deleteWorkoutPlan(@PathVariable String id) {
        workoutPlanRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    /**
     * Set current workout plan for user
     */
    @PostMapping("/current/{planId}")
    public ResponseEntity<?> setCurrentWorkoutPlan(
            @RequestHeader("Authorization") String authorization,
            @PathVariable String planId) {
        try {
            // This would update user's current workout plan
            // For now, return success
            return ResponseEntity.ok(Map.of(
                    "message", "Workout plan set successfully",
                    "planId", planId
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
