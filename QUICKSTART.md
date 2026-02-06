# 🚀 Quick Start Guide

## Get Your Finance Tracker Running in 3 Steps!

### Step 1: Open in Your IDE
1. Open IntelliJ IDEA / Eclipse / VS Code
2. Import the `finance-tracker` folder as a Maven project
3. Wait for dependencies to download

### Step 2: Run the Application
**Option A - Using IDE:**
- Find `FinanceTrackerApplication.java` in `src/main/java/com/financetracker/`
- Right-click → Run

**Option B - Using Terminal:**
```bash
cd finance-tracker
mvn spring-boot:run
```

### Step 3: Open Your Browser
Go to: **http://localhost:8080**

That's it! 🎉

## What to Try First:

1. **Add Your First Expense**
   - Click on "💸 Expenses" tab
   - Fill in the form (Description, Amount, Category, Date)
   - Click "Add Expense"

2. **Set a Budget**
   - Click on "🎯 Budgets" tab
   - Choose a category and set a monthly limit
   - Click "Set Budget"

3. **Check Your Dashboard**
   - Click on "📊 Dashboard" tab
   - See your spending chart and budget alerts!

## Need Help?

- **H2 Database Console**: http://localhost:8080/h2-console
  - URL: `jdbc:h2:mem:financedb`
  - Username: `sa`
  - Password: (empty)

- **API Testing**: Use tools like Postman or browser
  - Example: http://localhost:8080/api/expenses

## Common Issues:

**❌ Port 8080 already in use?**
- Edit `application.properties`
- Change `server.port=8080` to `server.port=8081`

**❌ Maven not found?**
- Ensure Maven is installed
- Or use your IDE's built-in Maven

**❌ Java version error?**
- This project requires Java 17+
- Check: `java -version`

---

**Enjoy building and learning! 🚀**
