package com.financetracker.repository;

import com.financetracker.model.Budget;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface BudgetRepository extends JpaRepository<Budget, Long> {
    
    // Find budget by category
    Optional<Budget> findByCategory(String category);
    
    // Check if budget exists for category
    boolean existsByCategory(String category);
}
