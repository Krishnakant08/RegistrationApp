using FluentValidation;
using Microsoft.Extensions.DependencyInjection;
using RegistrationApp.BAL.Mappings;
using RegistrationApp.BAL.Services;
using RegistrationApp.BAL.Validators;
using RegistrationApp.Domain.Interfaces;
using RegistrationApp.Domain.Interfaces.DTOs;

namespace RegistrationApp.BAL;

public static class ServiceCollectionExtensions
{
    public static IServiceCollection AddBusinessLayer(this IServiceCollection services)
    {
        // AutoMapper — scans current assembly for profiles
        services.AddAutoMapper(typeof(UserMappingProfile).Assembly);

        // FluentValidation
        services.AddScoped<IValidator<RegisterRequestDto>, RegisterValidator>();

        // Business services
        services.AddScoped<IUserService, UserService>();

        return services;
    }
}
