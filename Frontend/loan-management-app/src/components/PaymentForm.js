import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { paymentAPI, loanAPI } from '../services/api';

function PaymentForm() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    loanId: '',
    amount: '',
    paymentDate: new Date().toISOString().split('T')[0],
    dueDate: new Date().toISOString().split('T')[0],
    paymentMethod: 'Cash',
    transactionReference: '',
    notes: '',
  });

  const [loans, setLoans] = useState([]);
  const [selectedLoan, setSelectedLoan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchLoans();
  }, []);

  const fetchLoans = async () => {
    try {
      const response = await loanAPI.getAll();
      const activeLoans = response.data.filter(l => l.status === 'Active' || l.status === 'Approved');
      setLoans(activeLoans);
    } catch (err) {
      console.error('Failed to fetch loans');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));

    // Auto-fill payment amount when loan changes
    if (name === 'loanId') {
      const loan = loans.find(l => l.loanId === parseInt(value));
      if (loan) {
        setSelectedLoan(loan);
        setFormData(prev => ({
          ...prev,
          amount: loan.monthlyPayment.toString(),
        }));
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await paymentAPI.create({
        loanId: parseInt(formData.loanId),
        amount: parseFloat(formData.amount),
        paymentDate: formData.paymentDate,
        dueDate: formData.dueDate,
        paymentMethod: formData.paymentMethod,
        transactionReference: formData.transactionReference,
        notes: formData.notes,
      });
      navigate('/payments');
    } catch (err) {
      setError('Failed to create payment');
      setLoading(false);
    }
  };

  return (
    <div className="payment-form-page">
      <div className="page-header">
        <h2>Add New Payment</h2>
      </div>

      {error && <div className="error">{error}</div>}

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Loan *</label>
            <select
              name="loanId"
              value={formData.loanId}
              onChange={handleChange}
              required
            >
              <option value="">Select Loan</option>
              {loans.map(loan => (
                <option key={loan.loanId} value={loan.loanId}>
                  {loan.loanNumber} - {loan.customerName} (Outstanding: ${loan.outstandingBalance.toLocaleString()})
                </option>
              ))}
            </select>
          </div>

          {selectedLoan && (
            <div className="card" style={{ marginBottom: '1.5rem', backgroundColor: '#f8f9fa' }}>
              <h4>Loan Details</h4>
              <p><strong>Customer:</strong> {selectedLoan.customerName}</p>
              <p><strong>Loan Type:</strong> {selectedLoan.loanTypeName}</p>
              <p><strong>Principal:</strong> ${selectedLoan.principalAmount.toLocaleString()}</p>
              <p><strong>Monthly Payment:</strong> ${selectedLoan.monthlyPayment.toLocaleString()}</p>
              <p><strong>Outstanding Balance:</strong> ${selectedLoan.outstandingBalance.toLocaleString()}</p>
              <p><strong>Total Paid:</strong> ${selectedLoan.totalPaid.toLocaleString()}</p>
            </div>
          )}

          <div className="form-group">
            <label>Payment Amount *</label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              step="0.01"
              required
            />
          </div>

          <div className="form-group">
            <label>Payment Date *</label>
            <input
              type="date"
              name="paymentDate"
              value={formData.paymentDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Due Date *</label>
            <input
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Payment Method *</label>
            <select
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleChange}
              required
            >
              <option value="Cash">Cash</option>
              <option value="Check">Check</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Card">Card</option>
              <option value="Online Payment">Online Payment</option>
            </select>
          </div>

          <div className="form-group">
            <label>Transaction Reference</label>
            <input
              type="text"
              name="transactionReference"
              value={formData.transactionReference}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows="3"
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Processing...' : 'Create Payment'}
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/payments')}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PaymentForm;
