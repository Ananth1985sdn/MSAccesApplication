using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using LoanManagementAPI.Data;
using LoanManagementAPI.Models;
using LoanManagementAPI.DTOs;

namespace LoanManagementAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class LoansController : ControllerBase
    {
        private readonly LoanDbContext _context;

        public LoansController(LoanDbContext context)
        {
            _context = context;
        }

        // GET: api/Loans
        [HttpGet]
        public async Task<ActionResult<IEnumerable<LoanDto>>> GetLoans()
        {
            var loans = await _context.Loans
                .Include(l => l.Customer)
                .Include(l => l.LoanType)
                .Select(l => new LoanDto
                {
                    LoanId = l.LoanId,
                    CustomerId = l.CustomerId,
                    CustomerName = l.Customer.FirstName + " " + l.Customer.LastName,
                    LoanTypeId = l.LoanTypeId,
                    LoanTypeName = l.LoanType.TypeName,
                    LoanNumber = l.LoanNumber,
                    PrincipalAmount = l.PrincipalAmount,
                    InterestRate = l.InterestRate,
                    TermMonths = l.TermMonths,
                    MonthlyPayment = l.MonthlyPayment,
                    StartDate = l.StartDate,
                    EndDate = l.EndDate,
                    Status = l.Status,
                    OutstandingBalance = l.OutstandingBalance,
                    TotalPaid = l.TotalPaid,
                    Notes = l.Notes
                })
                .ToListAsync();

            return Ok(loans);
        }

        // GET: api/Loans/5
        [HttpGet("{id}")]
        public async Task<ActionResult<LoanDto>> GetLoan(int id)
        {
            var loan = await _context.Loans
                .Include(l => l.Customer)
                .Include(l => l.LoanType)
                .Where(l => l.LoanId == id)
                .Select(l => new LoanDto
                {
                    LoanId = l.LoanId,
                    CustomerId = l.CustomerId,
                    CustomerName = l.Customer.FirstName + " " + l.Customer.LastName,
                    LoanTypeId = l.LoanTypeId,
                    LoanTypeName = l.LoanType.TypeName,
                    LoanNumber = l.LoanNumber,
                    PrincipalAmount = l.PrincipalAmount,
                    InterestRate = l.InterestRate,
                    TermMonths = l.TermMonths,
                    MonthlyPayment = l.MonthlyPayment,
                    StartDate = l.StartDate,
                    EndDate = l.EndDate,
                    Status = l.Status,
                    OutstandingBalance = l.OutstandingBalance,
                    TotalPaid = l.TotalPaid,
                    Notes = l.Notes
                })
                .FirstOrDefaultAsync();

            if (loan == null)
            {
                return NotFound();
            }

            return Ok(loan);
        }

        // GET: api/Loans/customer/5
        [HttpGet("customer/{customerId}")]
        public async Task<ActionResult<IEnumerable<LoanDto>>> GetLoansByCustomer(int customerId)
        {
            var loans = await _context.Loans
                .Include(l => l.Customer)
                .Include(l => l.LoanType)
                .Where(l => l.CustomerId == customerId)
                .Select(l => new LoanDto
                {
                    LoanId = l.LoanId,
                    CustomerId = l.CustomerId,
                    CustomerName = l.Customer.FirstName + " " + l.Customer.LastName,
                    LoanTypeId = l.LoanTypeId,
                    LoanTypeName = l.LoanType.TypeName,
                    LoanNumber = l.LoanNumber,
                    PrincipalAmount = l.PrincipalAmount,
                    InterestRate = l.InterestRate,
                    TermMonths = l.TermMonths,
                    MonthlyPayment = l.MonthlyPayment,
                    StartDate = l.StartDate,
                    EndDate = l.EndDate,
                    Status = l.Status,
                    OutstandingBalance = l.OutstandingBalance,
                    TotalPaid = l.TotalPaid,
                    Notes = l.Notes
                })
                .ToListAsync();

            return Ok(loans);
        }

        // POST: api/Loans
        [HttpPost]
        public async Task<ActionResult<LoanDto>> CreateLoan(CreateLoanDto loanDto)
        {
            // Calculate monthly payment using amortization formula
            var monthlyRate = (double)(loanDto.InterestRate / 100 / 12);
            var monthlyPayment = monthlyRate > 0
                ? (decimal)((double)loanDto.PrincipalAmount * monthlyRate * Math.Pow(1 + monthlyRate, loanDto.TermMonths) /
                    (Math.Pow(1 + monthlyRate, loanDto.TermMonths) - 1))
                : loanDto.PrincipalAmount / loanDto.TermMonths;

            var loan = new Loan
            {
                CustomerId = loanDto.CustomerId,
                LoanTypeId = loanDto.LoanTypeId,
                LoanNumber = GenerateLoanNumber(),
                PrincipalAmount = loanDto.PrincipalAmount,
                InterestRate = loanDto.InterestRate,
                TermMonths = loanDto.TermMonths,
                MonthlyPayment = Math.Round(monthlyPayment, 2),
                StartDate = loanDto.StartDate,
                Status = "Pending",
                OutstandingBalance = loanDto.PrincipalAmount,
                TotalPaid = 0,
                Notes = loanDto.Notes,
                CreatedDate = DateTime.UtcNow
            };

            _context.Loans.Add(loan);
            await _context.SaveChangesAsync();

            var result = await GetLoan(loan.LoanId);
            return CreatedAtAction(nameof(GetLoan), new { id = loan.LoanId }, result.Value);
        }

        // PUT: api/Loans/5
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateLoan(int id, UpdateLoanDto loanDto)
        {
            var loan = await _context.Loans.FindAsync(id);

            if (loan == null)
            {
                return NotFound();
            }

            loan.Status = loanDto.Status;
            loan.OutstandingBalance = loanDto.OutstandingBalance;
            loan.Notes = loanDto.Notes;
            loan.ModifiedDate = DateTime.UtcNow;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!LoanExists(id))
                {
                    return NotFound();
                }
                throw;
            }

            return NoContent();
        }

        // DELETE: api/Loans/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteLoan(int id)
        {
            var loan = await _context.Loans.FindAsync(id);
            if (loan == null)
            {
                return NotFound();
            }

            _context.Loans.Remove(loan);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool LoanExists(int id)
        {
            return _context.Loans.Any(e => e.LoanId == id);
        }

        private string GenerateLoanNumber()
        {
            return $"LN{DateTime.UtcNow:yyyyMMddHHmmss}";
        }
    }
}
