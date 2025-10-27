import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { loanAPI } from '../services/api';

function Loans() {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchLoans();
  }, []);

  const fetchLoans = async () => {
    try {
      const response = await loanAPI.getAll();
      setLoans(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch loans');
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this loan?')) {
      try {
        await loanAPI.delete(id);
        fetchLoans();
      } catch (err) {
        setError('Failed to delete loan');
      }
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      'Pending': 'badge-warning',
      'Approved': 'badge-info',
      'Active': 'badge-success',
      'Closed': 'badge-secondary',
      'Defaulted': 'badge-danger',
    };
    return colors[status] || 'badge-secondary';
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="loans-page">
      <div className="page-header">
        <h2>Loans</h2>
        <Link to="/loans/new" className="btn btn-primary">Add New Loan</Link>
      </div>

      {error && <div className="error">{error}</div>}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Loan Number</th>
              <th>Customer</th>
              <th>Type</th>
              <th>Principal</th>
              <th>Rate</th>
              <th>Monthly Payment</th>
              <th>Outstanding</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loans.map(loan => (
              <tr key={loan.loanId}>
                <td>{loan.loanNumber}</td>
                <td>{loan.customerName}</td>
                <td>{loan.loanTypeName}</td>
                <td>${loan.principalAmount.toLocaleString()}</td>
                <td>{loan.interestRate}%</td>
                <td>${loan.monthlyPayment.toLocaleString()}</td>
                <td>${loan.outstandingBalance.toLocaleString()}</td>
                <td>
                  <span className={`badge ${getStatusBadge(loan.status)}`}>
                    {loan.status}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <Link to={`/loans/edit/${loan.loanId}`} className="btn btn-secondary">
                      Edit
                    </Link>
                    <button onClick={() => handleDelete(loan.loanId)} className="btn btn-danger">
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Loans;
