# Loan Management System

A modern web-based loan management system migrated from MS Access to React.js frontend and .NET Core backend with PostgreSQL database.

## Architecture

- **Frontend**: React.js
- **Backend**: .NET Core 8.0 Web API
- **Database**: PostgreSQL
- **ORM**: Entity Framework Core

## Features

- Customer Management (CRUD operations)
- Loan Management (Create, Update, Track)
- Payment Processing and Tracking
- Dashboard with Statistics
- Multiple Loan Types (Personal, Home, Auto, Business)
- Automated Interest Calculations
- Payment History

## Project Structure

```
MSAccesApplication/
├── Backend/
│   └── LoanManagementAPI/
│       ├── Controllers/          # API Controllers
│       ├── Models/               # Entity Models
│       ├── Data/                 # DbContext and Migrations
│       ├── DTOs/                 # Data Transfer Objects
│       ├── Program.cs            # Application Entry Point
│       └── appsettings.json      # Configuration
├── Frontend/
│   └── loan-management-app/
│       ├── public/               # Static Files
│       ├── src/
│       │   ├── components/       # React Components
│       │   ├── services/         # API Services
│       │   ├── App.js           # Main App Component
│       │   └── index.js         # Application Entry
│       └── package.json
└── Loan.accdb                   # Original MS Access Database
```

## Database Schema

### Tables

1. **Customers**
   - Customer information including personal details
   - Contact information
   - Identification details

2. **LoanTypes**
   - Pre-defined loan types
   - Default interest rates
   - Maximum term limits

3. **Loans**
   - Loan details and terms
   - Links to customers and loan types
   - Status tracking
   - Balance management

4. **Payments**
   - Payment records
   - Principal and interest breakdown
   - Payment methods
   - Transaction references

## Setup Instructions

### Prerequisites

- .NET Core 8.0 SDK
- Node.js (v18 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd Backend/LoanManagementAPI
   ```

2. Update the connection string in `appsettings.json`:
   ```json
   {
     "ConnectionStrings": {
       "DefaultConnection": "Host=localhost;Port=5432;Database=LoanManagementDB;Username=postgres;Password=yourpassword"
     }
   }
   ```

3. Install dependencies and run migrations:
   ```bash
   dotnet restore
   dotnet ef migrations add InitialCreate
   dotnet ef database update
   ```

4. Run the API:
   ```bash
   dotnet run
   ```

   The API will be available at `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd Frontend/loan-management-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Update the API URL in `src/services/api.js` if needed:
   ```javascript
   const API_BASE_URL = 'http://localhost:5000/api';
   ```

4. Start the development server:
   ```bash
   npm start
   ```

   The application will open at `http://localhost:3000`

## API Endpoints

### Customers
- `GET /api/customers` - Get all customers
- `GET /api/customers/{id}` - Get customer by ID
- `POST /api/customers` - Create new customer
- `PUT /api/customers/{id}` - Update customer
- `DELETE /api/customers/{id}` - Delete customer

### Loans
- `GET /api/loans` - Get all loans
- `GET /api/loans/{id}` - Get loan by ID
- `GET /api/loans/customer/{customerId}` - Get loans by customer
- `POST /api/loans` - Create new loan
- `PUT /api/loans/{id}` - Update loan
- `DELETE /api/loans/{id}` - Delete loan

### Payments
- `GET /api/payments` - Get all payments
- `GET /api/payments/{id}` - Get payment by ID
- `GET /api/payments/loan/{loanId}` - Get payments by loan
- `POST /api/payments` - Create new payment
- `DELETE /api/payments/{id}` - Delete payment

### Loan Types
- `GET /api/loantypes` - Get all loan types
- `GET /api/loantypes/{id}` - Get loan type by ID

## Environment Variables

### Backend (.NET Core)
Configure in `appsettings.json`:
- `ConnectionStrings:DefaultConnection` - PostgreSQL connection string

### Frontend (React)
- `REACT_APP_API_URL` - Backend API URL (optional, defaults to http://localhost:5000/api)

## Development

### Database Migrations

To create a new migration:
```bash
dotnet ef migrations add MigrationName
```

To update the database:
```bash
dotnet ef database update
```

To rollback:
```bash
dotnet ef database update PreviousMigrationName
```

### Building for Production

#### Backend
```bash
cd Backend/LoanManagementAPI
dotnet publish -c Release -o ./publish
```

#### Frontend
```bash
cd Frontend/loan-management-app
npm run build
```

## Key Features Explained

### Loan Calculation
The system automatically calculates monthly payments using the standard amortization formula:
```
M = P * [r(1 + r)^n] / [(1 + r)^n - 1]
```
Where:
- M = Monthly payment
- P = Principal amount
- r = Monthly interest rate
- n = Number of months

### Payment Processing
When a payment is recorded:
1. Interest is calculated on the outstanding balance
2. Remaining amount is applied to principal
3. Loan balance is automatically updated
4. Loan status changes to "Closed" when fully paid

## Future Enhancements

- User authentication and authorization
- Role-based access control
- Advanced reporting and analytics
- Email notifications for due payments
- Document management for loan agreements
- SMS reminders
- Payment gateway integration
- Mobile application

## Migration from MS Access

The original MS Access database (`Loan.accdb`) has been analyzed and migrated to a modern web stack:

1. **Data Model**: Recreated as Entity Framework models
2. **Forms**: Converted to React components
3. **Queries**: Implemented as LINQ queries in controllers
4. **Reports**: Available through dashboard and API endpoints
5. **Business Logic**: Moved to API controllers and services

## Support

For issues or questions, please create an issue in the repository.

## License

This project is licensed under the MIT License.
