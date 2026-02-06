package com.financetracker.service;

import com.financetracker.model.Budget;
import com.financetracker.repository.BudgetRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class BudgetService {
    
    @Autowired
    private BudgetRepository budgetRepository;
    
    @Autowired
    private ExpenseService expenseService;
    
    // Get all budgets
    public List<Budget> getAllBudgets() {
        return budgetRepository.findAll();
    }
    
    // Get budget by ID
    public Optional<Budget> getBudgetById(Long id) {
        return budgetRepository.findById(id);
    }
    
    // Save or update budget
    public Budget saveBudget(Budget budget) {
        return budgetRepository.save(budget);
    }
    
    // Delete budget
    public void deleteBudget(Long id) {
        budgetRepository.deleteById(id);
    }
    
    // Get budget by category
    public Optional<Budget> getBudgetByCategory(String category) {
        return budgetRepository.findByCategory(category);
    }
    
    // Check budget status for all categories
    public List<Map<String, Object>> getBudgetStatus() {
        List<Budget> budgets = budgetRepository.findAll();
        Map<String, Double> categoryTotals = expenseService.getCategoryTotalsCurrentMonth();
        
        List<Map<String, Object>> statusList = new ArrayList<>();
        
        for (Budget budget : budgets) {
            Map<String, Object> status = new HashMap<>();
            Double spent = categoryTotals.getOrDefault(budget.getCategory(), 0.0);
            Double limit = budget.getMonthlyLimit();
            Double remaining = limit - spent;
            Double percentageUsed = (spent / limit) * 100;
            
            status.put("category", budget.getCategory());
            status.put("limit", limit);
            status.put("spent", spent);
            status.put("remaining", remaining);
            status.put("percentageUsed", percentageUsed);
            status.put("isOverBudget", spent > limit);
            status.put("isNearLimit", percentageUsed >= 80 && percentageUsed < 100);
            status.put("alertEnabled", budget.getAlertEnabled());
            
            statusList.add(status);
        }
        
        return statusList;
    }
}
