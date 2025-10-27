namespace LoanManagementAPI.DTOs
{
    public class LoanDto
    {
        public int LoanId { get; set; }
        public int CustomerId { get; set; }
        public string CustomerName { get; set; } = string.Empty;
        public int LoanTypeId { get; set; }
        public string LoanTypeName { get; set; } = string.Empty;
        public string LoanNumber { get; set; } = string.Empty;
        public decimal PrincipalAmount { get; set; }
        public decimal InterestRate { get; set; }
        public int TermMonths { get; set; }
        public decimal MonthlyPayment { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime? EndDate { get; set; }
        public string Status { get; set; } = string.Empty;
        public decimal OutstandingBalance { get; set; }
        public decimal TotalPaid { get; set; }
        public string? Notes { get; set; }
    }

    public class CreateLoanDto
    {
        public int CustomerId { get; set; }
        public int LoanTypeId { get; set; }
        public decimal PrincipalAmount { get; set; }
        public decimal InterestRate { get; set; }
        public int TermMonths { get; set; }
        public DateTime StartDate { get; set; }
        public string? Notes { get; set; }
    }

    public class UpdateLoanDto
    {
        public string Status { get; set; } = string.Empty;
        public decimal OutstandingBalance { get; set; }
        public string? Notes { get; set; }
    }
}
