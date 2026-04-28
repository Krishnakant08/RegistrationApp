using RegistrationApp.Domain.Enums;

namespace RegistrationApp.Domain.Interfaces.DTOs;

/// <summary>
/// Inbound DTO — data sent by the client to register a user.
/// Placed in Domain so IUserService doesn't depend on BAL.
/// </summary>
public class RegisterRequestDto
{
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
    public string ConfirmPassword { get; set; } = string.Empty;
    public string? PhoneNumber { get; set; }
    public DateTime DateOfBirth { get; set; }
    public Gender Gender { get; set; }
}

/// <summary>
/// Outbound DTO — data returned to the client after registration or lookup.
/// </summary>
public class RegisterResponseDto
{
    public int Id { get; set; }
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public string FullName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string? PhoneNumber { get; set; }
    public DateTime DateOfBirth { get; set; }
    public Gender Gender { get; set; }
    public DateTime CreatedAt { get; set; }
    public bool IsActive { get; set; }
}
