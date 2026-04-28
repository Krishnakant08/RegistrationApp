using Microsoft.EntityFrameworkCore;
using RegistrationApp.Domain;
using RegistrationApp.Domain.Enums;

namespace RegistrationApp.DAL;

/// <summary>
/// EF Core DbContext for the RegisterDB database.
/// Scaffold command used to generate/update from existing DB:
///
///   dotnet ef dbcontext scaffold \
///     "Server=.;Database=RegisterDB;Trusted_Connection=True;TrustServerCertificate=True;" \
///     Microsoft.EntityFrameworkCore.SqlServer \
///     -o Models --force --project RegistrationApp.DAL
/// </summary>
public class RegisterDbContext : DbContext
{
    public RegisterDbContext(DbContextOptions<RegisterDbContext> options) : base(options) { }

    public DbSet<User> Users { get; set; } = null!;

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<User>(entity =>
        {
            entity.ToTable("Users");

            entity.HasKey(e => e.Id);

            entity.Property(e => e.Id)
                  .UseIdentityColumn();

            entity.Property(e => e.FirstName)
                  .IsRequired()
                  .HasMaxLength(100);

            entity.Property(e => e.LastName)
                  .IsRequired()
                  .HasMaxLength(100);

            entity.Property(e => e.Email)
                  .IsRequired()
                  .HasMaxLength(255);

            entity.HasIndex(e => e.Email)
                  .IsUnique()
                  .HasDatabaseName("IX_Users_Email");

            entity.Property(e => e.PasswordHash)
                  .IsRequired()
                  .HasMaxLength(500);

            entity.Property(e => e.PhoneNumber)
                  .HasMaxLength(20);

            entity.Property(e => e.DateOfBirth)
                  .HasColumnType("date");

            entity.Property(e => e.Gender)
                  .HasConversion<byte>()
                  .HasDefaultValue(Gender.Male);

            entity.Property(e => e.CreatedAt)
                  .HasColumnType("datetime2")
                  .HasDefaultValueSql("GETUTCDATE()");

            entity.Property(e => e.UpdatedAt)
                  .HasColumnType("datetime2")
                  .HasDefaultValueSql("GETUTCDATE()");

            entity.Property(e => e.IsActive)
                  .HasDefaultValue(true);

            // Ignore computed property — not a DB column
            entity.Ignore(e => e.FullName);
        });
    }
}
