using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using LoanManagementAPI.Data;
using LoanManagementAPI.Models;
using LoanManagementAPI.DTOs;

namespace LoanManagementAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PaymentsController : ControllerBase
    {
        private readonly LoanDbContext _context;

        public PaymentsController(LoanDbContext context)
        {
            _context = context;
        }

        // GET: api/Payments
        [HttpGet]
        public async Task<ActionResult<IEnumerable<PaymentDto>>> GetPayments()
        {
            var payments = await _context.Payments
                .Include(p => p.Loan)
                .Select(p => new PaymentDto
                {
                    PaymentId = p.PaymentId,
                    LoanId = p.LoanId,
                    LoanNumber = p.Loan.LoanNumber,
                    PaymentNumber = p.PaymentNumber,
                    Amount = p.Amount,
                    PrincipalAmount = p.PrincipalAmount,
                    InterestAmount = p.InterestAmount,
                    PaymentDate = p.PaymentDate,
                    DueDate = p.DueDate,
                    PaymentMethod = p.PaymentMethod,
                    Status = p.Status,
                    TransactionReference = p.TransactionReference,
                    Notes = p.Notes
                })
                .ToListAsync();

            return Ok(payments);
        }

        // GET: api/Payments/5
        [HttpGet("{id}")]
        public async Task<ActionResult<PaymentDto>> GetPayment(int id)
        {
            var payment = await _context.Payments
                .Include(p => p.Loan)
                .Where(p => p.PaymentId == id)
                .Select(p => new PaymentDto
                {
                    PaymentId = p.PaymentId,
                    LoanId = p.LoanId,
                    LoanNumber = p.Loan.LoanNumber,
                    PaymentNumber = p.PaymentNumber,
                    Amount = p.Amount,
                    PrincipalAmount = p.PrincipalAmount,
                    InterestAmount = p.InterestAmount,
                    PaymentDate = p.PaymentDate,
                    DueDate = p.DueDate,
                    PaymentMethod = p.PaymentMethod,
                    Status = p.Status,
                    TransactionReference = p.TransactionReference,
                    Notes = p.Notes
                })
                .FirstOrDefaultAsync();

            if (payment == null)
            {
                return NotFound();
            }

            return Ok(payment);
        }

        // GET: api/Payments/loan/5
        [HttpGet("loan/{loanId}")]
        public async Task<ActionResult<IEnumerable<PaymentDto>>> GetPaymentsByLoan(int loanId)
        {
            var payments = await _context.Payments
                .Include(p => p.Loan)
                .Where(p => p.LoanId == loanId)
                .Select(p => new PaymentDto
                {
                    PaymentId = p.PaymentId,
                    LoanId = p.LoanId,
                    LoanNumber = p.Loan.LoanNumber,
                    PaymentNumber = p.PaymentNumber,
                    Amount = p.Amount,
                    PrincipalAmount = p.PrincipalAmount,
                    InterestAmount = p.InterestAmount,
                    PaymentDate = p.PaymentDate,
                    DueDate = p.DueDate,
                    PaymentMethod = p.PaymentMethod,
                    Status = p.Status,
                    TransactionReference = p.TransactionReference,
                    Notes = p.Notes
                })
                .OrderByDescending(p => p.PaymentDate)
                .ToListAsync();

            return Ok(payments);
        }

        // POST: api/Payments
        [HttpPost]
        public async Task<ActionResult<PaymentDto>> CreatePayment(CreatePaymentDto paymentDto)
        {
            var loan = await _context.Loans.FindAsync(paymentDto.LoanId);
            if (loan == null)
            {
                return BadRequest("Loan not found");
            }

            // Calculate interest and principal amounts
            var monthlyRate = loan.InterestRate / 100 / 12;
            var interestAmount = loan.OutstandingBalance * monthlyRate;
            var principalAmount = paymentDto.Amount - interestAmount;

            var payment = new Payment
            {
                LoanId = paymentDto.LoanId,
                PaymentNumber = GeneratePaymentNumber(),
                Amount = paymentDto.Amount,
                PrincipalAmount = principalAmount,
                InterestAmount = interestAmount,
                PaymentDate = paymentDto.PaymentDate,
                DueDate = paymentDto.DueDate,
                PaymentMethod = paymentDto.PaymentMethod,
                Status = "Completed",
                TransactionReference = paymentDto.TransactionReference,
                Notes = paymentDto.Notes,
                CreatedDate = DateTime.UtcNow
            };

            _context.Payments.Add(payment);

            // Update loan outstanding balance and total paid
            loan.OutstandingBalance -= principalAmount;
            loan.TotalPaid += paymentDto.Amount;
            loan.ModifiedDate = DateTime.UtcNow;

            if (loan.OutstandingBalance <= 0)
            {
                loan.Status = "Closed";
                loan.EndDate = DateTime.UtcNow;
            }
            else if (loan.Status == "Pending")
            {
                loan.Status = "Active";
            }

            await _context.SaveChangesAsync();

            var result = await GetPayment(payment.PaymentId);
            return CreatedAtAction(nameof(GetPayment), new { id = payment.PaymentId }, result.Value);
        }

        // DELETE: api/Payments/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePayment(int id)
        {
            var payment = await _context.Payments.Include(p => p.Loan).FirstOrDefaultAsync(p => p.PaymentId == id);
            if (payment == null)
            {
                return NotFound();
            }

            // Reverse the payment impact on the loan
            var loan = payment.Loan;
            loan.OutstandingBalance += payment.PrincipalAmount;
            loan.TotalPaid -= payment.Amount;
            loan.ModifiedDate = DateTime.UtcNow;

            _context.Payments.Remove(payment);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private string GeneratePaymentNumber()
        {
            return $"PAY{DateTime.UtcNow:yyyyMMddHHmmss}";
        }
    }
}
