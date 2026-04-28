using Microsoft.EntityFrameworkCore;
using RegistrationApp.Domain;
using RegistrationApp.Domain.Interfaces;

namespace RegistrationApp.DAL.Repositories;

/// <summary>
/// EF Core implementation of IUserRepository.
/// All DB operations are async and cancellation-token–aware.
/// </summary>
public sealed class UserRepository : IUserRepository
{
    private readonly RegisterDbContext _db;

    public UserRepository(RegisterDbContext db)
    {
        _db = db;
    }

    public async Task<User?> GetByIdAsync(int id, CancellationToken ct = default)
        => await _db.Users
                    .AsNoTracking()
                    .FirstOrDefaultAsync(u => u.Id == id && u.IsActive, ct);

    public async Task<User?> GetByEmailAsync(string email, CancellationToken ct = default)
        => await _db.Users
                    .AsNoTracking()
                    .FirstOrDefaultAsync(u => u.Email == email.ToLowerInvariant(), ct);

    public async Task<IEnumerable<User>> GetAllAsync(CancellationToken ct = default)
        => await _db.Users
                    .AsNoTracking()
                    .Where(u => u.IsActive)
                    .OrderByDescending(u => u.CreatedAt)
                    .ToListAsync(ct);

    public async Task<User> AddAsync(User user, CancellationToken ct = default)
    {
        user.Email = user.Email.ToLowerInvariant();
        user.CreatedAt = DateTime.UtcNow;
        user.UpdatedAt = DateTime.UtcNow;

        await _db.Users.AddAsync(user, ct);
        await _db.SaveChangesAsync(ct);
        return user;
    }

    public async Task<User> UpdateAsync(User user, CancellationToken ct = default)
    {
        user.UpdatedAt = DateTime.UtcNow;
        _db.Users.Update(user);
        await _db.SaveChangesAsync(ct);
        return user;
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken ct = default)
    {
        var user = await _db.Users.FindAsync([id], ct);
        if (user is null) return false;

        // Soft delete
        user.IsActive = false;
        user.UpdatedAt = DateTime.UtcNow;
        await _db.SaveChangesAsync(ct);
        return true;
    }

    public async Task<bool> ExistsByEmailAsync(string email, CancellationToken ct = default)
        => await _db.Users
                    .AnyAsync(u => u.Email == email.ToLowerInvariant(), ct);
}
