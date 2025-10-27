import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { paymentAPI } from '../services/api';

function Payments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      const response = await paymentAPI.getAll();
      setPayments(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch payments');
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this payment? This will affect the loan balance.')) {
      try {
        await paymentAPI.delete(id);
        fetchPayments();
      } catch (err) {
        setError('Failed to delete payment');
      }
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      'Pending': 'badge-warning',
      'Completed': 'badge-success',
      'Failed': 'badge-danger',
      'Cancelled': 'badge-secondary',
    };
    return colors[status] || 'badge-secondary';
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="payments-page">
      <div className="page-header">
        <h2>Payments</h2>
        <Link to="/payments/new" className="btn btn-primary">Add New Payment</Link>
      </div>

      {error && <div className="error">{error}</div>}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Payment Number</th>
              <th>Loan Number</th>
              <th>Amount</th>
              <th>Principal</th>
              <th>Interest</th>
              <th>Payment Date</th>
              <th>Method</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {payments.map(payment => (
              <tr key={payment.paymentId}>
                <td>{payment.paymentNumber}</td>
                <td>{payment.loanNumber}</td>
                <td>${payment.amount.toLocaleString()}</td>
                <td>${payment.principalAmount.toLocaleString()}</td>
                <td>${payment.interestAmount.toLocaleString()}</td>
                <td>{new Date(payment.paymentDate).toLocaleDateString()}</td>
                <td>{payment.paymentMethod}</td>
                <td>
                  <span className={`badge ${getStatusBadge(payment.status)}`}>
                    {payment.status}
                  </span>
                </td>
                <td>
                  <button onClick={() => handleDelete(payment.paymentId)} className="btn btn-danger">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Payments;
