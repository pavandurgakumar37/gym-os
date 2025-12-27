package com.gym.repository;

import com.gym.model.DietPlan;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * DietPlan Repository
 * Handles database operations for DietPlan entities
 */
@Repository
public interface DietPlanRepository extends MongoRepository<DietPlan, String> {

    List<DietPlan> findByFitnessGoal(String fitnessGoal);

    List<DietPlan> findByFitnessGoalAndIsActiveTrue(String fitnessGoal);

    List<DietPlan> findByBodyWeightRange(String bodyWeightRange);

    List<DietPlan> findByIsActiveTrue();
}
