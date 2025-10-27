using Microsoft.EntityFrameworkCore;
using LoanManagementAPI.Models;

namespace LoanManagementAPI.Data
{
    public class LoanDbContext : DbContext
    {
        public LoanDbContext(DbContextOptions<LoanDbContext> options) : base(options)
        {
        }

        public DbSet<Customer> Customers { get; set; }
        public DbSet<LoanType> LoanTypes { get; set; }
        public DbSet<Loan> Loans { get; set; }
        public DbSet<Payment> Payments { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configure Customer entity
            modelBuilder.Entity<Customer>(entity =>
            {
                entity.HasKey(e => e.CustomerId);
                entity.HasIndex(e => e.Email).IsUnique();
                entity.Property(e => e.CreatedDate).HasDefaultValueSql("CURRENT_TIMESTAMP");
            });

            // Configure LoanType entity
            modelBuilder.Entity<LoanType>(entity =>
            {
                entity.HasKey(e => e.LoanTypeId);
            });

            // Configure Loan entity
            modelBuilder.Entity<Loan>(entity =>
            {
                entity.HasKey(e => e.LoanId);
                entity.HasIndex(e => e.LoanNumber).IsUnique();
                entity.Property(e => e.CreatedDate).HasDefaultValueSql("CURRENT_TIMESTAMP");

                entity.HasOne(e => e.Customer)
                    .WithMany(c => c.Loans)
                    .HasForeignKey(e => e.CustomerId)
                    .OnDelete(DeleteBehavior.Restrict);

                entity.HasOne(e => e.LoanType)
                    .WithMany(lt => lt.Loans)
                    .HasForeignKey(e => e.LoanTypeId)
                    .OnDelete(DeleteBehavior.Restrict);
            });

            // Configure Payment entity
            modelBuilder.Entity<Payment>(entity =>
            {
                entity.HasKey(e => e.PaymentId);
                entity.HasIndex(e => e.PaymentNumber).IsUnique();
                entity.Property(e => e.CreatedDate).HasDefaultValueSql("CURRENT_TIMESTAMP");

                entity.HasOne(e => e.Loan)
                    .WithMany(l => l.Payments)
                    .HasForeignKey(e => e.LoanId)
                    .OnDelete(DeleteBehavior.Restrict);
            });

            // Seed initial data
            SeedData(modelBuilder);
        }

        private void SeedData(ModelBuilder modelBuilder)
        {
            // Seed Loan Types
            modelBuilder.Entity<LoanType>().HasData(
                new LoanType
                {
                    LoanTypeId = 1,
                    TypeName = "Personal Loan",
                    Description = "Unsecured personal loan for various purposes",
                    DefaultInterestRate = 8.5m,
                    MaxTermMonths = 60,
                    IsActive = true
                },
                new LoanType
                {
                    LoanTypeId = 2,
                    TypeName = "Home Loan",
                    Description = "Secured loan for purchasing or refinancing a home",
                    DefaultInterestRate = 5.5m,
                    MaxTermMonths = 360,
                    IsActive = true
                },
                new LoanType
                {
                    LoanTypeId = 3,
                    TypeName = "Auto Loan",
                    Description = "Secured loan for purchasing a vehicle",
                    DefaultInterestRate = 6.5m,
                    MaxTermMonths = 72,
                    IsActive = true
                },
                new LoanType
                {
                    LoanTypeId = 4,
                    TypeName = "Business Loan",
                    Description = "Loan for business purposes and expansion",
                    DefaultInterestRate = 9.5m,
                    MaxTermMonths = 120,
                    IsActive = true
                }
            );
        }
    }
}
