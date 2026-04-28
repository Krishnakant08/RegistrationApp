namespace RegistrationApp.BAL.Helpers;

/// <summary>
/// Wraps BCrypt.Net to provide a stable password-hashing contract.
/// Work factor 12 is recommended for production (adjust based on server speed).
/// </summary>
public static class PasswordHasher
{
    private const int WorkFactor = 12;

    /// <summary>Hashes a plain-text password using BCrypt.</summary>
    public static string Hash(string plainTextPassword)
    {
        if (string.IsNullOrWhiteSpace(plainTextPassword))
            throw new ArgumentException("Password must not be empty.", nameof(plainTextPassword));

        return BCrypt.Net.BCrypt.HashPassword(plainTextPassword, WorkFactor);
    }

    /// <summary>Verifies a plain-text password against a stored hash.</summary>
    public static bool Verify(string plainTextPassword, string hash)
    {
        if (string.IsNullOrWhiteSpace(plainTextPassword) || string.IsNullOrWhiteSpace(hash))
            return false;

        return BCrypt.Net.BCrypt.Verify(plainTextPassword, hash);
    }
}
