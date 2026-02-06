// API Base URL
const API_URL = 'http://localhost:8085/api';

// Global Variables
let categoryChart = null;

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Set today's date as default
    document.getElementById('date').valueAsDate = new Date();
    
    // Load initial data
    loadDashboard();
    loadExpenses();
    loadBudgets();
    
    // Setup event listeners
    document.getElementById('expenseForm').addEventListener('submit', handleExpenseSubmit);
    document.getElementById('budgetForm').addEventListener('submit', handleBudgetSubmit);
}

// Tab Switching
function switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active from all buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    document.getElementById(`${tabName}-tab`).classList.add('active');
    event.target.classList.add('active');
    
    // Refresh data when switching tabs
    if (tabName === 'dashboard') loadDashboard();
    if (tabName === 'expenses') loadExpenses();
    if (tabName === 'budgets') loadBudgets();
}

// Load Dashboard Data
async function loadDashboard() {
    try {
        // Load total spending
        const totalResponse = await fetch(`${API_URL}/expenses/total`);
        const totalData = await totalResponse.json();
        document.getElementById('totalSpending').textContent = `₹${totalData.total.toFixed(2)}`;
        
        // Load monthly comparison
        const comparisonResponse = await fetch(`${API_URL}/expenses/monthly-comparison`);
        const comparison = await comparisonResponse.json();
        
        document.getElementById('currentMonthTotal').textContent = `₹${comparison.currentMonth.toFixed(2)}`;
        document.getElementById('previousMonthTotal').textContent = `₹${comparison.previousMonth.toFixed(2)}`;
        
        const changeElement = document.getElementById('percentageChange');
        const percentChange = comparison.percentageChange.toFixed(1);
        const changeText = comparison.increased 
            ? `↑ ${Math.abs(percentChange)}% more than last month`
            : `↓ ${Math.abs(percentChange)}% less than last month`;
        
        changeElement.textContent = changeText;
        changeElement.className = `comparison-change ${comparison.increased ? 'positive' : 'negative'}`;
        
        // Load category totals for chart
        const categoryResponse = await fetch(`${API_URL}/expenses/category-totals`);
        const categoryData = await categoryResponse.json();
        renderCategoryChart(categoryData);
        
        // Load budget alerts
        const budgetResponse = await fetch(`${API_URL}/budgets/status`);
        const budgetStatus = await budgetResponse.json();
        renderBudgetAlerts(budgetStatus);
        
    } catch (error) {
        console.error('Error loading dashboard:', error);
    }
}

// Render Category Chart
function renderCategoryChart(data) {
    const ctx = document.getElementById('categoryChart').getContext('2d');
    
    // Destroy existing chart if it exists
    if (categoryChart) {
        categoryChart.destroy();
    }
    
    const categories = Object.keys(data);
    const amounts = Object.values(data);
    
    if (categories.length === 0) {
        ctx.fillStyle = '#6b7280';
        ctx.font = '14px Inter';
        ctx.textAlign = 'center';
        ctx.fillText('No expenses yet', ctx.canvas.width / 2, ctx.canvas.height / 2);
        return;
    }
    
    const colors = [
        '#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', 
        '#10b981', '#3b82f6', '#ef4444', '#14b8a6'
    ];
    
    categoryChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: categories,
            datasets: [{
                data: amounts,
                backgroundColor: colors,
                borderWidth: 2,
                borderColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: {
                            size: 12,
                            family: 'Inter'
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `${context.label}: ₹${context.parsed.toFixed(2)}`;
                        }
                    }
                }
            }
        }
    });
}

// Render Budget Alerts
function renderBudgetAlerts(budgets) {
    const container = document.getElementById('budgetAlerts');
    
    if (budgets.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🎯</div>
                <p>No budgets set yet. Go to Budgets tab to create one!</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = budgets.map(budget => {
        const alertClass = budget.isOverBudget ? 'danger' : 
                          budget.isNearLimit ? 'warning' : 'success';
        
        const statusText = budget.isOverBudget ? '⚠️ Over Budget!' :
                          budget.isNearLimit ? '⚠️ Near Limit' : '✅ On Track';
        
        return `
            <div class="budget-alert ${alertClass}">
                <div class="budget-alert-header">
                    <h3>${budget.category}</h3>
                    <span>${statusText}</span>
                </div>
                <p>Spent: ₹${budget.spent.toFixed(2)} / ₹${budget.limit.toFixed(2)}</p>
                <p>Remaining: ₹${budget.remaining.toFixed(2)}</p>
                <div class="budget-progress">
                    <div class="budget-progress-bar ${alertClass}" 
                         style="width: ${Math.min(budget.percentageUsed, 100)}%">
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Load Expenses
async function loadExpenses() {
    try {
        const response = await fetch(`${API_URL}/expenses`);
        const expenses = await response.json();
        renderExpenses(expenses);
    } catch (error) {
        console.error('Error loading expenses:', error);
    }
}

// Render Expenses
function renderExpenses(expenses) {
    const container = document.getElementById('expensesList');
    
    if (expenses.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">💸</div>
                <p>No expenses recorded yet. Add your first expense above!</p>
            </div>
        `;
        return;
    }
    
    const categoryIcons = {
        'Food': '🍔',
        'Transport': '🚗',
        'Shopping': '🛍️',
        'Entertainment': '🎬',
        'Bills': '📄',
        'Healthcare': '🏥',
        'Education': '📚',
        'Other': '📌'
    };
    
    container.innerHTML = expenses.map(expense => `
        <div class="expense-item">
            <div class="expense-icon">${categoryIcons[expense.category] || '📌'}</div>
            <div class="expense-details">
                <h4>${expense.description}</h4>
                <p class="expense-meta">${expense.category} • ${formatDate(expense.date)}</p>
                ${expense.notes ? `<p class="expense-meta">📝 ${expense.notes}</p>` : ''}
            </div>
            <div class="expense-amount">₹${expense.amount.toFixed(2)}</div>
            <button class="btn btn-danger" onclick="deleteExpense(${expense.id})">Delete</button>
        </div>
    `).join('');
}

// Handle Expense Submit
async function handleExpenseSubmit(e) {
    e.preventDefault();
    
    const expense = {
        description: document.getElementById('description').value,
        amount: parseFloat(document.getElementById('amount').value),
        category: document.getElementById('category').value,
        date: document.getElementById('date').value, // Already in YYYY-MM-DD format
        notes: document.getElementById('notes').value
    };
    
    console.log('Sending expense:', expense); // Debug
    
    try {
        const response = await fetch(`${API_URL}/expenses`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(expense)
        });
        
        const responseText = await response.text();
        console.log('Response status:', response.status);
        console.log('Response text:', responseText);
        
        if (response.ok) {
            // Reset form
            e.target.reset();
            document.getElementById('date').valueAsDate = new Date();
            
            // Reload data
            loadExpenses();
            loadDashboard();
            
            alert('✅ Expense added successfully!');
        } else {
            console.error('Error response:', responseText);
            alert('❌ Failed to add expense: ' + responseText);
        }
    } catch (error) {
        console.error('Error adding expense:', error);
        alert('❌ Failed to add expense. Check console for details.');
    }
}
// Delete Expense
async function deleteExpense(id) {
    if (!confirm('Are you sure you want to delete this expense?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/expenses/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            loadExpenses();
            loadDashboard();
            alert('✅ Expense deleted successfully!');
        }
    } catch (error) {
        console.error('Error deleting expense:', error);
        alert('❌ Failed to delete expense. Please try again.');
    }
}

// Load Budgets
async function loadBudgets() {
    try {
        const response = await fetch(`${API_URL}/budgets`);
        const budgets = await response.json();
        renderBudgetsList(budgets);
    } catch (error) {
        console.error('Error loading budgets:', error);
    }
}

// Render Budgets List
function renderBudgetsList(budgets) {
    const container = document.getElementById('budgetsList');
    
    if (budgets.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🎯</div>
                <p>No budgets set yet. Create your first budget above!</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = budgets.map(budget => `
        <div class="budget-item">
            <div class="budget-info">
                <h4>${budget.category}</h4>
                <p class="budget-limit">Monthly Limit: ₹${budget.monthlyLimit.toFixed(2)}</p>
            </div>
            <button class="btn btn-danger" onclick="deleteBudget(${budget.id})">Delete</button>
        </div>
    `).join('');
}

// Handle Budget Submit
async function handleBudgetSubmit(e) {
    e.preventDefault();
    
    const budget = {
        category: document.getElementById('budgetCategory').value,
        monthlyLimit: parseFloat(document.getElementById('monthlyLimit').value),
        alertEnabled: true
    };
    
    try {
        const response = await fetch(`${API_URL}/budgets`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(budget)
        });
        
        if (response.ok) {
            // Reset form
            e.target.reset();
            
            // Reload data
            loadBudgets();
            loadDashboard();
            
            alert('✅ Budget set successfully!');
        } else {
            alert('❌ This category already has a budget. Please delete it first to update.');
        }
    } catch (error) {
        console.error('Error setting budget:', error);
        alert('❌ Failed to set budget. Please try again.');
    }
}

// Delete Budget
async function deleteBudget(id) {
    if (!confirm('Are you sure you want to delete this budget?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/budgets/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            loadBudgets();
            loadDashboard();
            alert('✅ Budget deleted successfully!');
        }
    } catch (error) {
        console.error('Error deleting budget:', error);
        alert('❌ Failed to delete budget. Please try again.');
    }
}

// Utility: Format Date
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-IN', options);
}
