package com.gym.repository;

import com.gym.model.User;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * User Repository
 * Handles database operations for User entities
 */
@Repository
public interface UserRepository extends MongoRepository<User, String> {

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    List<User> findByRole(String role);

    List<User> findByCurrentLevel(String currentLevel);

    List<User> findByStreakDaysGreaterThan(Integer streakDays);

    List<User> findByIsActiveTrue();
}
