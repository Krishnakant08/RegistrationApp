namespace RegistrationApp.Server.Models;

/// <summary>
/// Unified API response envelope used across all endpoints.
/// Provides consistent structure for success and error payloads.
/// </summary>
public sealed class ApiResponse<T>
{
    public bool Status { get; set; }
    public string Message { get; set; } = string.Empty;
    public T? Data { get; set; }
    public IEnumerable<string>? Errors { get; set; }

    public static ApiResponse<T> Success(T data, string message = "Success") =>
        new() { Status = true, Message = message, Data = data };

    public static ApiResponse<T> Failure(string message, IEnumerable<string>? errors = null) =>
        new() { Status = false, Message = message, Errors = errors };
}

/// <summary>Non-generic convenience overload for responses with no data payload.</summary>
public sealed class ApiResponse
{
    public bool Status { get; set; }
    public string Message { get; set; } = string.Empty;
    public IEnumerable<string>? Errors { get; set; }

    public static ApiResponse Success(string message = "Success") =>
        new() { Status = true, Message = message };

    public static ApiResponse Failure(string message, IEnumerable<string>? errors = null) =>
        new() { Status = false, Message = message, Errors = errors };
}
