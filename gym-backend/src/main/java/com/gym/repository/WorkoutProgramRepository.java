package com.gym.repository;

import com.gym.model.WorkoutProgram;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * WorkoutProgram Repository
 * Handles database operations for WorkoutProgram entities
 */
@Repository
public interface WorkoutProgramRepository extends MongoRepository<WorkoutProgram, String> {

    List<WorkoutProgram> findByCategory(String category);

    List<WorkoutProgram> findByCategoryAndIsActiveTrue(String category);

    List<WorkoutProgram> findByDifficulty(String difficulty);

    List<WorkoutProgram> findByTargetAudienceContaining(String targetAudience);

    List<WorkoutProgram> findByIsActiveTrue();
}
