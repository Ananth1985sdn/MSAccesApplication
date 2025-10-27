using System.ComponentModel.DataAnnotations;

namespace LoanManagementAPI.Models
{
    public class LoanType
    {
        [Key]
        public int LoanTypeId { get; set; }

        [Required]
        [StringLength(100)]
        public string TypeName { get; set; } = string.Empty;

        [StringLength(500)]
        public string? Description { get; set; }

        [Range(0, 100)]
        public decimal DefaultInterestRate { get; set; }

        public int MaxTermMonths { get; set; }

        public bool IsActive { get; set; } = true;

        // Navigation property
        public virtual ICollection<Loan> Loans { get; set; } = new List<Loan>();
    }
}
