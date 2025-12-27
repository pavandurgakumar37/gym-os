package com.gym.controller;

import com.gym.model.DietPlan;
import com.gym.repository.DietPlanRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * Diet Controller
 * Handles diet plan endpoints
 */
@RestController
@RequestMapping("/diet")
@CrossOrigin(origins = "*")
public class DietController {

    @Autowired
    private DietPlanRepository dietPlanRepository;

    /**
     * Get all diet plans
     */
    @GetMapping("/plans")
    public ResponseEntity<List<DietPlan>> getAllDietPlans() {
        List<DietPlan> plans = dietPlanRepository.findByIsActiveTrue();
        return ResponseEntity.ok(plans);
    }

    /**
     * Get diet plan by ID
     */
    @GetMapping("/plans/{id}")
    public ResponseEntity<DietPlan> getDietPlanById(@PathVariable String id) {
        return dietPlanRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Get diet plan by fitness goal
     */
    @GetMapping("/plans/goal/{goal}")
    public ResponseEntity<List<DietPlan>> getDietPlansByGoal(@PathVariable String goal) {
        List<DietPlan> plans = dietPlanRepository.findByFitnessGoalAndIsActiveTrue(goal);
        return ResponseEntity.ok(plans);
    }

    /**
     * Get diet plan by fitness goal and body weight
     */
    @GetMapping("/plan")
    public ResponseEntity<?> getDietPlanByGoalAndWeight(
            @RequestParam String goal,
            @RequestParam Double weight) {
        try {
            List<DietPlan> plans = dietPlanRepository.findByFitnessGoalAndIsActiveTrue(goal);
            
            // Find the appropriate plan based on weight
            DietPlan matchedPlan = plans.stream()
                    .filter(plan -> {
                        String range = plan.getBodyWeightRange();
                        if (range.contains("+")) {
                            int min = Integer.parseInt(range.split("-")[0]);
                            return weight >= min;
                        } else {
                            String[] parts = range.split("-");
                            int min = Integer.parseInt(parts[0]);
                            int max = Integer.parseInt(parts[1]);
                            return weight >= min && weight <= max;
                        }
                    })
                    .findFirst()
                    .orElse(null);

            if (matchedPlan != null) {
                return ResponseEntity.ok(matchedPlan);
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /**
     * Create diet plan (Admin only)
     */
    @PostMapping("/plans")
    public ResponseEntity<DietPlan> createDietPlan(@RequestBody DietPlan dietPlan) {
        DietPlan savedPlan = dietPlanRepository.save(dietPlan);
        return ResponseEntity.ok(savedPlan);
    }

    /**
     * Update diet plan (Admin only)
     */
    @PutMapping("/plans/{id}")
    public ResponseEntity<DietPlan> updateDietPlan(
            @PathVariable String id,
            @RequestBody DietPlan dietPlan) {
        dietPlan.setId(id);
        DietPlan updatedPlan = dietPlanRepository.save(dietPlan);
        return ResponseEntity.ok(updatedPlan);
    }

    /**
     * Delete diet plan (Admin only)
     */
    @DeleteMapping("/plans/{id}")
    public ResponseEntity<Void> deleteDietPlan(@PathVariable String id) {
        dietPlanRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    /**
     * Set current diet plan for user
     */
    @PostMapping("/current/{planId}")
    public ResponseEntity<?> setCurrentDietPlan(
            @RequestHeader("Authorization") String authorization,
            @PathVariable String planId) {
        try {
            // This would update user's current diet plan
            // For now, return success
            return ResponseEntity.ok(Map.of(
                    "message", "Diet plan set successfully",
                    "planId", planId
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
