package com.gym.repository;

import com.gym.model.WorkoutPlan;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * WorkoutPlan Repository
 * Handles database operations for WorkoutPlan entities
 */
@Repository
public interface WorkoutPlanRepository extends MongoRepository<WorkoutPlan, String> {

    List<WorkoutPlan> findByLevel(String level);

    List<WorkoutPlan> findByLevelAndIsActiveTrue(String level);

    List<WorkoutPlan> findByFitnessGoalsContaining(String fitnessGoal);

    List<WorkoutPlan> findByDaysPerWeekLessThanEqual(Integer daysPerWeek);

    List<WorkoutPlan> findByIsActiveTrue();
}
