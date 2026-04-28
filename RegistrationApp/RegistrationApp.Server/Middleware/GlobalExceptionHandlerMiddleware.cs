using System.Net;
using System.Text.Json;
using FluentValidation;
using RegistrationApp.Server.Models;

namespace RegistrationApp.Server.Middleware;

/// <summary>
/// Catches all unhandled exceptions and returns structured ApiResponse JSON.
/// Differentiates between validation errors, not-found, conflict, and server faults.
/// </summary>
public sealed class GlobalExceptionHandlerMiddleware
{
    private readonly RequestDelegate _next;
    private readonly ILogger<GlobalExceptionHandlerMiddleware> _logger;

    private static readonly JsonSerializerOptions _jsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase
    };

    public GlobalExceptionHandlerMiddleware(
        RequestDelegate next,
        ILogger<GlobalExceptionHandlerMiddleware> logger)
    {
        _next   = next;
        _logger = logger;
    }

    public async Task InvokeAsync(HttpContext context)
    {
        try
        {
            await _next(context);
        }
        catch (ValidationException ex)
        {
            _logger.LogWarning("Validation failed: {Errors}", ex.Message);
            await WriteResponse(
                context,
                HttpStatusCode.BadRequest,
                ApiResponse<object>.Failure(
                    "Validation failed.",
                    ex.Errors.Select(e => e.ErrorMessage)));
        }
        catch (InvalidOperationException ex)
        {
            _logger.LogWarning("Business rule violation: {Message}", ex.Message);
            await WriteResponse(
                context,
                HttpStatusCode.Conflict,
                ApiResponse<object>.Failure(ex.Message));
        }
        catch (KeyNotFoundException ex)
        {
            _logger.LogWarning("Resource not found: {Message}", ex.Message);
            await WriteResponse(
                context,
                HttpStatusCode.NotFound,
                ApiResponse<object>.Failure(ex.Message));
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Unhandled exception occurred.");
            await WriteResponse(
                context,
                HttpStatusCode.InternalServerError,
                ApiResponse<object>.Failure("An unexpected error occurred. Please try again later."));
        }
    }

    private static Task WriteResponse<T>(HttpContext context, HttpStatusCode statusCode, T payload)
    {
        context.Response.ContentType = "application/json";
        context.Response.StatusCode  = (int)statusCode;
        return context.Response.WriteAsync(JsonSerializer.Serialize(payload, _jsonOptions));
    }
}
