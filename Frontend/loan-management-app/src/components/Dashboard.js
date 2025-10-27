import React, { useState, useEffect } from 'react';
import { customerAPI, loanAPI, paymentAPI } from '../services/api';
import { Link } from 'react-router-dom';

function Dashboard() {
  const [stats, setStats] = useState({
    totalCustomers: 0,
    totalLoans: 0,
    activeLoans: 0,
    totalPayments: 0,
    totalDisbursed: 0,
    totalCollected: 0,
    outstandingAmount: 0,
  });
  const [loading, setLoading] = useState(true);
  const [recentLoans, setRecentLoans] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [customersRes, loansRes, paymentsRes] = await Promise.all([
        customerAPI.getAll(),
        loanAPI.getAll(),
        paymentAPI.getAll(),
      ]);

      const customers = customersRes.data;
      const loans = loansRes.data;
      const payments = paymentsRes.data;

      const activeLoans = loans.filter(l => l.status === 'Active' || l.status === 'Approved');
      const totalDisbursed = loans.reduce((sum, loan) => sum + loan.principalAmount, 0);
      const totalCollected = loans.reduce((sum, loan) => sum + loan.totalPaid, 0);
      const outstandingAmount = loans.reduce((sum, loan) => sum + loan.outstandingBalance, 0);

      setStats({
        totalCustomers: customers.length,
        totalLoans: loans.length,
        activeLoans: activeLoans.length,
        totalPayments: payments.length,
        totalDisbursed,
        totalCollected,
        outstandingAmount,
      });

      setRecentLoans(loans.slice(0, 5));
      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="dashboard">
      <div className="page-header">
        <h2>Dashboard</h2>
      </div>

      <div className="stats-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2rem'
      }}>
        <div className="stat-card card">
          <h3 style={{ color: '#667eea', marginBottom: '0.5rem' }}>Total Customers</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.totalCustomers}</p>
        </div>

        <div className="stat-card card">
          <h3 style={{ color: '#667eea', marginBottom: '0.5rem' }}>Total Loans</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.totalLoans}</p>
        </div>

        <div className="stat-card card">
          <h3 style={{ color: '#28a745', marginBottom: '0.5rem' }}>Active Loans</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.activeLoans}</p>
        </div>

        <div className="stat-card card">
          <h3 style={{ color: '#667eea', marginBottom: '0.5rem' }}>Total Disbursed</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>${stats.totalDisbursed.toLocaleString()}</p>
        </div>

        <div className="stat-card card">
          <h3 style={{ color: '#28a745', marginBottom: '0.5rem' }}>Total Collected</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>${stats.totalCollected.toLocaleString()}</p>
        </div>

        <div className="stat-card card">
          <h3 style={{ color: '#dc3545', marginBottom: '0.5rem' }}>Outstanding</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>${stats.outstandingAmount.toLocaleString()}</p>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3>Recent Loans</h3>
          <Link to="/loans" className="btn btn-primary">View All Loans</Link>
        </div>
        {recentLoans.length > 0 ? (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Loan Number</th>
                  <th>Customer</th>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentLoans.map(loan => (
                  <tr key={loan.loanId}>
                    <td>{loan.loanNumber}</td>
                    <td>{loan.customerName}</td>
                    <td>{loan.loanTypeName}</td>
                    <td>${loan.principalAmount.toLocaleString()}</td>
                    <td>
                      <span className={`badge badge-${getStatusColor(loan.status)}`}>
                        {loan.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p>No loans found</p>
        )}
      </div>
    </div>
  );
}

function getStatusColor(status) {
  switch (status) {
    case 'Active': return 'success';
    case 'Approved': return 'info';
    case 'Pending': return 'warning';
    case 'Closed': return 'secondary';
    default: return 'danger';
  }
}

export default Dashboard;
