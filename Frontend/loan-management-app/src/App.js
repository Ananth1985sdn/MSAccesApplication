import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Customers from './components/Customers';
import CustomerForm from './components/CustomerForm';
import Loans from './components/Loans';
import LoanForm from './components/LoanForm';
import Payments from './components/Payments';
import PaymentForm from './components/PaymentForm';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="nav-container">
            <h1 className="nav-title">Loan Management System</h1>
            <ul className="nav-menu">
              <li><Link to="/">Dashboard</Link></li>
              <li><Link to="/customers">Customers</Link></li>
              <li><Link to="/loans">Loans</Link></li>
              <li><Link to="/payments">Payments</Link></li>
            </ul>
          </div>
        </nav>

        <div className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/customers/new" element={<CustomerForm />} />
            <Route path="/customers/edit/:id" element={<CustomerForm />} />
            <Route path="/loans" element={<Loans />} />
            <Route path="/loans/new" element={<LoanForm />} />
            <Route path="/loans/edit/:id" element={<LoanForm />} />
            <Route path="/payments" element={<Payments />} />
            <Route path="/payments/new" element={<PaymentForm />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
