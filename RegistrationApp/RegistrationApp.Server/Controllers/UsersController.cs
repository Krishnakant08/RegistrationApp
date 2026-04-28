using Microsoft.AspNetCore.Mvc;
using RegistrationApp.Domain.Interfaces;
using RegistrationApp.Domain.Interfaces.DTOs;
using RegistrationApp.Server.Models;

namespace RegistrationApp.Server.Controllers;

/// <summary>
/// Exposes user registration and retrieval endpoints.
/// All responses are wrapped in ApiResponse for consistent client handling.
/// </summary>
[ApiController]
[Route("api/users")]
[Produces("application/json")]
public sealed class UsersController : ControllerBase
{
    private readonly IUserService _userService;
    private readonly ILogger<UsersController> _logger;

    public UsersController(IUserService userService, ILogger<UsersController> logger)
    {
        _userService = userService;
        _logger      = logger;
    }

    /// <summary>Register a new user account.</summary>
    /// <param name="request">Registration payload.</param>
    /// <param name="ct">Cancellation token.</param>
    /// <returns>Created user data.</returns>
    [HttpPost("register")]
    [ProducesResponseType(typeof(ApiResponse<RegisterResponseDto>), StatusCodes.Status201Created)]
    [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status409Conflict)]
    public async Task<IActionResult> Register(
        [FromBody] RegisterRequestDto request,
        CancellationToken ct)
    {
        _logger.LogInformation("Registration attempt for email: {Email}", request.Email);

        var result = await _userService.RegisterAsync(request, ct);

        _logger.LogInformation("User registered successfully. Id: {Id}", result.Id);

        return CreatedAtAction(
            nameof(GetById),
            new { id = result.Id },
            ApiResponse<RegisterResponseDto>.Success(result, "Registration successful. Welcome!"));
    }

    /// <summary>Get a user by their ID.</summary>
    /// <param name="id">User ID.</param>
    /// <param name="ct">Cancellation token.</param>
    [HttpGet("{id:int}")]
    [ProducesResponseType(typeof(ApiResponse<RegisterResponseDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status404NotFound)]
    public async Task<IActionResult> GetById(int id, CancellationToken ct)
    {
        var user = await _userService.GetByIdAsync(id, ct);

        if (user is null)
            return NotFound(ApiResponse<object>.Failure($"User with ID {id} was not found."));

        return Ok(ApiResponse<RegisterResponseDto>.Success(user));
    }
}
