package com.financetracker.service;

import com.financetracker.model.Expense;
import com.financetracker.repository.ExpenseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.*;

@Service
public class ExpenseService {
    
    @Autowired
    private ExpenseRepository expenseRepository;
    
    // Get all expenses
    public List<Expense> getAllExpenses() {
        return expenseRepository.findAllByOrderByDateDesc();
    }
    
    // Get expense by ID
    public Optional<Expense> getExpenseById(Long id) {
        return expenseRepository.findById(id);
    }
    
    // Save expense
    public Expense saveExpense(Expense expense) {
        return expenseRepository.save(expense);
    }
    
    // Delete expense
    public void deleteExpense(Long id) {
        expenseRepository.deleteById(id);
    }
    
    // Get expenses by category
    public List<Expense> getExpensesByCategory(String category) {
        return expenseRepository.findByCategory(category);
    }
    
    // Get expenses for current month
    public List<Expense> getCurrentMonthExpenses() {
        LocalDate startOfMonth = LocalDate.now().withDayOfMonth(1);
        LocalDate endOfMonth = LocalDate.now().withDayOfMonth(LocalDate.now().lengthOfMonth());
        return expenseRepository.findByDateBetween(startOfMonth, endOfMonth);
    }
    
    // Get category totals for current month
    public Map<String, Double> getCategoryTotalsCurrentMonth() {
        LocalDate startOfMonth = LocalDate.now().withDayOfMonth(1);
        LocalDate endOfMonth = LocalDate.now().withDayOfMonth(LocalDate.now().lengthOfMonth());
        
        List<Object[]> results = expenseRepository.getTotalByCategory(startOfMonth, endOfMonth);
        Map<String, Double> categoryTotals = new HashMap<>();
        
        for (Object[] result : results) {
            categoryTotals.put((String) result[0], (Double) result[1]);
        }
        
        return categoryTotals;
    }
    
    // Get total spending for current month
    public Double getTotalSpendingCurrentMonth() {
        List<Expense> expenses = getCurrentMonthExpenses();
        return expenses.stream()
                .mapToDouble(Expense::getAmount)
                .sum();
    }
    
    // Get monthly comparison (current vs previous month)
    public Map<String, Object> getMonthlyComparison() {
        LocalDate now = LocalDate.now();
        
        // Current month
        LocalDate currentStart = now.withDayOfMonth(1);
        LocalDate currentEnd = now.withDayOfMonth(now.lengthOfMonth());
        
        // Previous month
        LocalDate previousStart = now.minusMonths(1).withDayOfMonth(1);
        LocalDate previousEnd = now.minusMonths(1).withDayOfMonth(now.minusMonths(1).lengthOfMonth());
        
        List<Expense> currentExpenses = expenseRepository.findByDateBetween(currentStart, currentEnd);
        List<Expense> previousExpenses = expenseRepository.findByDateBetween(previousStart, previousEnd);
        
        double currentTotal = currentExpenses.stream().mapToDouble(Expense::getAmount).sum();
        double previousTotal = previousExpenses.stream().mapToDouble(Expense::getAmount).sum();
        
        double percentageChange = previousTotal > 0 
            ? ((currentTotal - previousTotal) / previousTotal) * 100 
            : 0;
        
        Map<String, Object> comparison = new HashMap<>();
        comparison.put("currentMonth", currentTotal);
        comparison.put("previousMonth", previousTotal);
        comparison.put("percentageChange", percentageChange);
        comparison.put("increased", currentTotal > previousTotal);
        
        return comparison;
    }
}
