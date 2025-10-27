using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using LoanManagementAPI.Data;
using LoanManagementAPI.Models;

namespace LoanManagementAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class LoanTypesController : ControllerBase
    {
        private readonly LoanDbContext _context;

        public LoanTypesController(LoanDbContext context)
        {
            _context = context;
        }

        // GET: api/LoanTypes
        [HttpGet]
        public async Task<ActionResult<IEnumerable<LoanType>>> GetLoanTypes()
        {
            return await _context.LoanTypes.Where(lt => lt.IsActive).ToListAsync();
        }

        // GET: api/LoanTypes/5
        [HttpGet("{id}")]
        public async Task<ActionResult<LoanType>> GetLoanType(int id)
        {
            var loanType = await _context.LoanTypes.FindAsync(id);

            if (loanType == null)
            {
                return NotFound();
            }

            return loanType;
        }
    }
}
