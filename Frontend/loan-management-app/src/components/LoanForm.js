import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { loanAPI, customerAPI, loanTypeAPI } from '../services/api';

function LoanForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    customerId: '',
    loanTypeId: '',
    principalAmount: '',
    interestRate: '',
    termMonths: '',
    startDate: new Date().toISOString().split('T')[0],
    notes: '',
    status: 'Pending',
    outstandingBalance: '',
  });

  const [customers, setCustomers] = useState([]);
  const [loanTypes, setLoanTypes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCustomers();
    fetchLoanTypes();
    if (isEdit) {
      fetchLoan();
    }
  }, [id]);

  const fetchCustomers = async () => {
    try {
      const response = await customerAPI.getAll();
      setCustomers(response.data);
    } catch (err) {
      console.error('Failed to fetch customers');
    }
  };

  const fetchLoanTypes = async () => {
    try {
      const response = await loanTypeAPI.getAll();
      setLoanTypes(response.data);
    } catch (err) {
      console.error('Failed to fetch loan types');
    }
  };

  const fetchLoan = async () => {
    try {
      const response = await loanAPI.getById(id);
      const loan = response.data;
      setFormData({
        customerId: loan.customerId,
        loanTypeId: loan.loanTypeId,
        principalAmount: loan.principalAmount,
        interestRate: loan.interestRate,
        termMonths: loan.termMonths,
        startDate: loan.startDate.split('T')[0],
        notes: loan.notes || '',
        status: loan.status,
        outstandingBalance: loan.outstandingBalance,
      });
    } catch (err) {
      setError('Failed to fetch loan details');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));

    // Auto-fill interest rate when loan type changes
    if (name === 'loanTypeId' && !isEdit) {
      const selectedType = loanTypes.find(lt => lt.loanTypeId === parseInt(value));
      if (selectedType) {
        setFormData(prev => ({
          ...prev,
          interestRate: selectedType.defaultInterestRate,
        }));
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isEdit) {
        await loanAPI.update(id, {
          status: formData.status,
          outstandingBalance: parseFloat(formData.outstandingBalance),
          notes: formData.notes,
        });
      } else {
        await loanAPI.create({
          customerId: parseInt(formData.customerId),
          loanTypeId: parseInt(formData.loanTypeId),
          principalAmount: parseFloat(formData.principalAmount),
          interestRate: parseFloat(formData.interestRate),
          termMonths: parseInt(formData.termMonths),
          startDate: formData.startDate,
          notes: formData.notes,
        });
      }
      navigate('/loans');
    } catch (err) {
      setError(`Failed to ${isEdit ? 'update' : 'create'} loan`);
      setLoading(false);
    }
  };

  return (
    <div className="loan-form-page">
      <div className="page-header">
        <h2>{isEdit ? 'Edit Loan' : 'Add New Loan'}</h2>
      </div>

      {error && <div className="error">{error}</div>}

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Customer *</label>
            <select
              name="customerId"
              value={formData.customerId}
              onChange={handleChange}
              required
              disabled={isEdit}
            >
              <option value="">Select Customer</option>
              {customers.map(customer => (
                <option key={customer.customerId} value={customer.customerId}>
                  {customer.firstName} {customer.lastName}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Loan Type *</label>
            <select
              name="loanTypeId"
              value={formData.loanTypeId}
              onChange={handleChange}
              required
              disabled={isEdit}
            >
              <option value="">Select Loan Type</option>
              {loanTypes.map(type => (
                <option key={type.loanTypeId} value={type.loanTypeId}>
                  {type.typeName}
                </option>
              ))}
            </select>
          </div>

          {!isEdit && (
            <>
              <div className="form-group">
                <label>Principal Amount *</label>
                <input
                  type="number"
                  name="principalAmount"
                  value={formData.principalAmount}
                  onChange={handleChange}
                  step="0.01"
                  required
                />
              </div>

              <div className="form-group">
                <label>Interest Rate (%) *</label>
                <input
                  type="number"
                  name="interestRate"
                  value={formData.interestRate}
                  onChange={handleChange}
                  step="0.01"
                  required
                />
              </div>

              <div className="form-group">
                <label>Term (Months) *</label>
                <input
                  type="number"
                  name="termMonths"
                  value={formData.termMonths}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Start Date *</label>
                <input
                  type="date"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  required
                />
              </div>
            </>
          )}

          {isEdit && (
            <>
              <div className="form-group">
                <label>Status *</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  required
                >
                  <option value="Pending">Pending</option>
                  <option value="Approved">Approved</option>
                  <option value="Active">Active</option>
                  <option value="Closed">Closed</option>
                  <option value="Defaulted">Defaulted</option>
                </select>
              </div>

              <div className="form-group">
                <label>Outstanding Balance *</label>
                <input
                  type="number"
                  name="outstandingBalance"
                  value={formData.outstandingBalance}
                  onChange={handleChange}
                  step="0.01"
                  required
                />
              </div>
            </>
          )}

          <div className="form-group">
            <label>Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows="4"
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving...' : (isEdit ? 'Update Loan' : 'Create Loan')}
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/loans')}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default LoanForm;
