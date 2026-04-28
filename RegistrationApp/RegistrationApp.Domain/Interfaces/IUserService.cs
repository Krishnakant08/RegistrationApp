using RegistrationApp.Domain.Interfaces.DTOs;

namespace RegistrationApp.Domain.Interfaces;

/// <summary>
/// Business-logic contract for user operations.
/// Controllers depend on this abstraction only.
/// </summary>
public interface IUserService
{
    Task<RegisterResponseDto> RegisterAsync(RegisterRequestDto request, CancellationToken ct = default);
    Task<RegisterResponseDto?> GetByIdAsync(int id, CancellationToken ct = default);
}
