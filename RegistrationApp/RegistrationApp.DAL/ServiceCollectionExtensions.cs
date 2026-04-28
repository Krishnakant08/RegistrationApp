using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using RegistrationApp.DAL.Repositories;
using RegistrationApp.Domain.Interfaces;

namespace RegistrationApp.DAL;

/// <summary>
/// Extension method to register all DAL services cleanly.
/// Called from Program.cs — keeps the composition root thin.
/// </summary>
public static class ServiceCollectionExtensions
{
    public static IServiceCollection AddDataAccessLayer(
        this IServiceCollection services,
        IConfiguration configuration)
    {
        services.AddDbContext<RegisterDbContext>(options =>
            options.UseSqlServer(
                configuration.GetConnectionString("DefaultConnection"),
                sql => sql.MigrationsAssembly(typeof(RegisterDbContext).Assembly.FullName)
            )
        );

        services.AddScoped<IUserRepository, UserRepository>();

        return services;
    }
}
