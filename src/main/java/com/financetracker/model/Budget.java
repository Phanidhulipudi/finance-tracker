package com.financetracker.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;

@Entity
@Table(name = "budgets")
public class Budget {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @NotBlank(message = "Category is required")
    @Column(nullable = false, unique = true)
    private String category;
    
    @NotNull(message = "Monthly limit is required")
    @DecimalMin(value = "0.01", message = "Limit must be greater than 0")
    @Column(nullable = false)
    private Double monthlyLimit;
    
    @Column(nullable = false)
    private Boolean alertEnabled = true;
    
    // Constructors
    public Budget() {
    }
    
    public Budget(Long id, String category, Double monthlyLimit, Boolean alertEnabled) {
        this.id = id;
        this.category = category;
        this.monthlyLimit = monthlyLimit;
        this.alertEnabled = alertEnabled;
    }
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public String getCategory() {
        return category;
    }
    
    public void setCategory(String category) {
        this.category = category;
    }
    
    public Double getMonthlyLimit() {
        return monthlyLimit;
    }
    
    public void setMonthlyLimit(Double monthlyLimit) {
        this.monthlyLimit = monthlyLimit;
    }
    
    public Boolean getAlertEnabled() {
        return alertEnabled;
    }
    
    public void setAlertEnabled(Boolean alertEnabled) {
        this.alertEnabled = alertEnabled;
    }
}