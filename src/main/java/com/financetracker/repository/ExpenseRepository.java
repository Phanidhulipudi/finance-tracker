package com.financetracker.repository;

import com.financetracker.model.Expense;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface ExpenseRepository extends JpaRepository<Expense, Long> {
    
    // Find expenses by category
    List<Expense> findByCategory(String category);
    
    // Find expenses between dates
    List<Expense> findByDateBetween(LocalDate startDate, LocalDate endDate);
    
    // Find expenses by category and date range
    List<Expense> findByCategoryAndDateBetween(String category, LocalDate startDate, LocalDate endDate);
    
    // Get total spending by category for a date range
    @Query("SELECT e.category, SUM(e.amount) FROM Expense e WHERE e.date BETWEEN :startDate AND :endDate GROUP BY e.category")
    List<Object[]> getTotalByCategory(@Param("startDate") LocalDate startDate, @Param("endDate") LocalDate endDate);
    
    // Get all expenses ordered by date descending
    List<Expense> findAllByOrderByDateDesc();
}
