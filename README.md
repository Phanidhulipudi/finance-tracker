# 💰 Personal Finance Tracker

A full-stack web application built with Java Spring Boot, HTML, CSS, and JavaScript to help you track expenses, set budgets, and gain insights into your spending habits.

## 🌟 Features

- **📊 Interactive Dashboard**
  - Visual spending charts by category
  - Monthly comparison insights
  - Budget status alerts
  
- **💸 Expense Management**
  - Add, view, and delete expenses
  - Categorize spending (Food, Transport, Shopping, etc.)
  - Add notes to expenses
  
- **🎯 Budget Setting**
  - Set monthly limits for each category
  - Real-time budget tracking
  - Visual alerts when approaching limits

- **📈 Smart Insights**
  - Category-wise spending breakdown
  - Month-over-month comparison
  - Budget vs actual spending analysis

## 🛠️ Tech Stack

### Backend
- Java 17
- Spring Boot 3.2.0
- Spring Data JPA
- H2 Database (in-memory for development)
- Maven

### Frontend
- HTML5
- CSS3 (Modern, responsive design)
- Vanilla JavaScript (ES6+)
- Chart.js for visualizations

## 📋 Prerequisites

- Java JDK 17 or higher
- Maven 3.6+
- Your favorite IDE (IntelliJ IDEA, Eclipse, VS Code)

## 🚀 Getting Started

### 1. Clone or Download the Project

```bash
cd finance-tracker
```

### 2. Build the Project

```bash
mvn clean install
```

### 3. Run the Application

```bash
mvn spring-boot:run
```

Or run the main class `FinanceTrackerApplication.java` from your IDE.

### 4. Access the Application

- **Web App**: http://localhost:8080
- **H2 Console**: http://localhost:8080/h2-console
  - JDBC URL: `jdbc:h2:mem:financedb`
  - Username: `sa`
  - Password: (leave empty)

## 📚 API Endpoints

### Expenses

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/expenses` | Get all expenses |
| GET | `/api/expenses/{id}` | Get expense by ID |
| POST | `/api/expenses` | Create new expense |
| PUT | `/api/expenses/{id}` | Update expense |
| DELETE | `/api/expenses/{id}` | Delete expense |
| GET | `/api/expenses/current-month` | Get current month expenses |
| GET | `/api/expenses/category-totals` | Get totals by category |
| GET | `/api/expenses/total` | Get total spending |
| GET | `/api/expenses/monthly-comparison` | Compare current vs previous month |

### Budgets

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/budgets` | Get all budgets |
| GET | `/api/budgets/{id}` | Get budget by ID |
| POST | `/api/budgets` | Create new budget |
| PUT | `/api/budgets/{id}` | Update budget |
| DELETE | `/api/budgets/{id}` | Delete budget |
| GET | `/api/budgets/status` | Get budget status with alerts |

## 📁 Project Structure

```
finance-tracker/
├── src/
│   ├── main/
│   │   ├── java/com/financetracker/
│   │   │   ├── controller/          # REST Controllers
│   │   │   │   ├── ExpenseController.java
│   │   │   │   └── BudgetController.java
│   │   │   ├── model/               # Entity Classes
│   │   │   │   ├── Expense.java
│   │   │   │   └── Budget.java
│   │   │   ├── repository/          # Data Access Layer
│   │   │   │   ├── ExpenseRepository.java
│   │   │   │   └── BudgetRepository.java
│   │   │   ├── service/             # Business Logic
│   │   │   │   ├── ExpenseService.java
│   │   │   │   └── BudgetService.java
│   │   │   └── FinanceTrackerApplication.java
│   │   └── resources/
│   │       ├── static/              # Frontend Files
│   │       │   ├── index.html
│   │       │   ├── css/styles.css
│   │       │   └── js/app.js
│   │       └── application.properties
│   └── test/                        # Test Files
└── pom.xml                          # Maven Configuration
```

## 🎨 UI Features

- **Modern Design**: Clean, professional interface with smooth animations
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile
- **Interactive Charts**: Beautiful donut charts for category breakdowns
- **Real-time Updates**: Instant feedback on all actions
- **Smart Alerts**: Color-coded budget warnings

## 🔧 Configuration

### Switch to MySQL (Production)

1. Install MySQL and create database:
```sql
CREATE DATABASE finance_tracker;
```

2. Update `application.properties`:
```properties
# Comment out H2 configuration
# Uncomment MySQL configuration and update credentials
spring.datasource.url=jdbc:mysql://localhost:3306/finance_tracker
spring.datasource.username=your_username
spring.datasource.password=your_password
```

3. Add MySQL dependency to `pom.xml` (already included)

## 🎓 Learning Concepts Covered

### Backend Concepts
- ✅ Spring Boot application setup
- ✅ RESTful API design
- ✅ JPA/Hibernate ORM
- ✅ Repository pattern
- ✅ Service layer architecture
- ✅ CRUD operations
- ✅ Data validation
- ✅ Custom queries with JPQL

### Frontend Concepts
- ✅ Responsive CSS design
- ✅ Fetch API for HTTP requests
- ✅ DOM manipulation
- ✅ Event handling
- ✅ Chart.js integration
- ✅ Form validation
- ✅ Async/await patterns

### Full Stack Integration
- ✅ Frontend-Backend communication
- ✅ JSON data exchange
- ✅ REST API consumption
- ✅ Error handling
- ✅ State management

## 🚀 Next Steps / Enhancement Ideas

1. **User Authentication**
   - Add Spring Security
   - User registration and login
   - Personal expense tracking

2. **Advanced Features**
   - Export data to CSV/PDF
   - Recurring expenses
   - Income tracking
   - Financial goals
   - Multi-currency support

3. **Analytics**
   - Yearly trends
   - Custom date range reports
   - Spending predictions
   - Category recommendations

4. **UI Enhancements**
   - Dark mode
   - Custom themes
   - More chart types
   - Drag-and-drop functionality

## 🐛 Troubleshooting

**Port 8080 already in use?**
```properties
# Change port in application.properties
server.port=8081
```

**Database connection issues?**
- Check H2 console credentials
- Ensure database URL is correct
- For MySQL, verify service is running

**Frontend not loading?**
- Clear browser cache
- Check browser console for errors
- Verify API_URL in app.js matches your backend

## 📝 Sample Data

Try adding these sample expenses to get started:
- Groceries: ₹2,500 (Food)
- Uber ride: ₹350 (Transport)
- Movie tickets: ₹800 (Entertainment)
- Electricity bill: ₹1,200 (Bills)

Then set budgets:
- Food: ₹10,000/month
- Transport: ₹3,000/month
- Entertainment: ₹5,000/month

## 📄 License

This project is created for educational purposes. Feel free to use and modify as needed for your learning!

## 🤝 Contributing

This is a learning project, but suggestions and improvements are welcome!

---

**Happy Coding! 💻✨**

Built with ❤️ for learning Full Stack Java Development
