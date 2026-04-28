using AutoMapper;
using FluentValidation;
using RegistrationApp.BAL.Helpers;
using RegistrationApp.Domain;
using RegistrationApp.Domain.Interfaces;
using RegistrationApp.Domain.Interfaces.DTOs;

namespace RegistrationApp.BAL.Services;

/// <summary>
/// Orchestrates all business logic for user registration and retrieval.
/// Validates → maps → hashes → persists → returns DTO.
/// </summary>
public sealed class UserService : IUserService
{
    private readonly IUserRepository _repo;
    private readonly IMapper _mapper;
    private readonly IValidator<RegisterRequestDto> _validator;

    public UserService(
        IUserRepository repo,
        IMapper mapper,
        IValidator<RegisterRequestDto> validator)
    {
        _repo      = repo;
        _mapper    = mapper;
        _validator = validator;
    }

    /// <inheritdoc />
    public async Task<RegisterResponseDto> RegisterAsync(
        RegisterRequestDto request,
        CancellationToken ct = default)
    {
        // 1. Validate
        var validationResult = await _validator.ValidateAsync(request, ct);
        if (!validationResult.IsValid)
        {
            var errors = string.Join("; ", validationResult.Errors.Select(e => e.ErrorMessage));
            throw new ValidationException(validationResult.Errors);
        }

        // 2. Duplicate email check
        if (await _repo.ExistsByEmailAsync(request.Email, ct))
            throw new InvalidOperationException($"An account with email '{request.Email}' already exists.");

        // 3. Map DTO → Entity
        var user = _mapper.Map<User>(request);

        // 4. Hash password (never store plain text)
        user.PasswordHash = PasswordHasher.Hash(request.Password);

        // 5. Persist
        var savedUser = await _repo.AddAsync(user, ct);

        // 6. Return response DTO
        return _mapper.Map<RegisterResponseDto>(savedUser);
    }

    /// <inheritdoc />
    public async Task<RegisterResponseDto?> GetByIdAsync(int id, CancellationToken ct = default)
    {
        var user = await _repo.GetByIdAsync(id, ct);
        return user is null ? null : _mapper.Map<RegisterResponseDto>(user);
    }
}
