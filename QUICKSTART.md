# Quick Start Guide

Get the Loan Management System up and running in minutes!

## Prerequisites Check

Before starting, ensure you have:

- [ ] .NET Core 8.0 SDK installed (`dotnet --version`)
- [ ] Node.js v18+ installed (`node --version`)
- [ ] PostgreSQL 12+ installed and running
- [ ] Git installed (optional)

## Step-by-Step Setup

### 1. Database Setup (5 minutes)

```bash
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE LoanManagementDB;

# Exit PostgreSQL
\q
```

### 2. Backend Setup (3 minutes)

```bash
# Navigate to backend folder
cd Backend/LoanManagementAPI

# Restore packages
dotnet restore

# Update appsettings.json with your PostgreSQL password
# Edit appsettings.json and update the connection string

# Create and apply migrations
dotnet ef migrations add InitialCreate
dotnet ef database update

# Run the API
dotnet run
```

The API will start at: `http://localhost:5000`
Swagger UI will be available at: `http://localhost:5000/swagger`

### 3. Frontend Setup (3 minutes)

Open a new terminal:

```bash
# Navigate to frontend folder
cd Frontend/loan-management-app

# Install dependencies
npm install

# Start the application
npm start
```

The application will open automatically at: `http://localhost:3000`

## First Steps in the Application

### 1. Add Loan Types
The system comes pre-seeded with 4 loan types:
- Personal Loan (8.5% interest)
- Home Loan (5.5% interest)
- Auto Loan (6.5% interest)
- Business Loan (9.5% interest)

### 2. Add a Customer
1. Click on "Customers" in the navigation
2. Click "Add New Customer"
3. Fill in the required fields (First Name, Last Name, Date of Birth)
4. Click "Create Customer"

### 3. Create a Loan
1. Click on "Loans" in the navigation
2. Click "Add New Loan"
3. Select a customer
4. Select a loan type (interest rate will auto-fill)
5. Enter principal amount and term
6. Click "Create Loan"

### 4. Record a Payment
1. Click on "Payments" in the navigation
2. Click "Add New Payment"
3. Select a loan (shows outstanding balance)
4. Enter payment amount (defaults to monthly payment)
5. Select payment method
6. Click "Create Payment"

### 5. View Dashboard
- Click "Dashboard" to see overall statistics
- View total customers, loans, and financial summaries

## Default API Ports

- Backend API: `http://localhost:5000`
- Frontend App: `http://localhost:3000`

## Troubleshooting

### Backend won't start?
```bash
# Check if .NET Core is installed
dotnet --version

# Check for port conflicts
netstat -an | grep 5000

# View detailed errors
dotnet run --verbosity detailed
```

### Frontend won't start?
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules
npm install

# Check for port conflicts
lsof -i :3000  # Mac/Linux
netstat -ano | findstr :3000  # Windows
```

### Database connection errors?
1. Verify PostgreSQL is running
2. Check username/password in `appsettings.json`
3. Ensure database `LoanManagementDB` exists
4. Check connection string format

### CORS errors in browser?
- Ensure backend is running
- Check CORS configuration in `Program.cs`
- Verify API URL in `Frontend/loan-management-app/src/services/api.js`

## Testing the Installation

### Test Backend API
Visit: `http://localhost:5000/swagger`

Try these endpoints:
1. GET `/api/loantypes` - Should return 4 loan types
2. GET `/api/customers` - Should return empty array initially

### Test Frontend
Visit: `http://localhost:3000`

You should see:
- Navigation bar with menu items
- Dashboard with statistics (all zeros initially)
- No errors in browser console (F12)

## Sample Data (Optional)

To quickly test the system, create:

1. **Sample Customer**:
   - Name: John Doe
   - Email: john.doe@example.com
   - Phone: (555) 123-4567
   - DOB: 1990-01-01

2. **Sample Loan**:
   - Customer: John Doe
   - Type: Personal Loan
   - Amount: $10,000
   - Term: 36 months
   - Interest: 8.5%

3. **Sample Payment**:
   - Loan: Select the loan above
   - Amount: Will show monthly payment
   - Method: Bank Transfer

## Next Steps

- [ ] Review the README.md for detailed documentation
- [ ] Check MIGRATION_GUIDE.md for migration details
- [ ] Explore all features in the application
- [ ] Customize the application for your needs
- [ ] Set up authentication (future enhancement)
- [ ] Configure production settings

## Getting Help

1. Check the main README.md
2. Review API documentation at `/swagger`
3. Check browser console for errors (F12)
4. Review backend logs in terminal
5. Consult MIGRATION_GUIDE.md for architecture details

## Production Deployment

For production deployment:
1. Update `appsettings.json` with production database
2. Set `ASPNETCORE_ENVIRONMENT=Production`
3. Build frontend: `npm run build`
4. Publish backend: `dotnet publish -c Release`
5. Set up proper authentication
6. Configure HTTPS
7. Set up database backups
8. Configure logging and monitoring

---

Congratulations! Your Loan Management System is now running! 🎉
