using AutoMapper;
using RegistrationApp.Domain;
using RegistrationApp.Domain.Interfaces.DTOs;

namespace RegistrationApp.BAL.Mappings;

/// <summary>
/// AutoMapper profile: maps between User entity and DTOs.
/// </summary>
public sealed class UserMappingProfile : Profile
{
    public UserMappingProfile()
    {
        // RegisterRequestDto → User (inbound mapping)
        CreateMap<RegisterRequestDto, User>()
            .ForMember(dest => dest.PasswordHash, opt => opt.Ignore())   // set manually after hashing
            .ForMember(dest => dest.Id,           opt => opt.Ignore())
            .ForMember(dest => dest.CreatedAt,    opt => opt.Ignore())
            .ForMember(dest => dest.UpdatedAt,    opt => opt.Ignore())
            .ForMember(dest => dest.IsActive,     opt => opt.Ignore())
            .ForMember(dest => dest.FullName,     opt => opt.Ignore());

        // User → RegisterResponseDto (outbound mapping)
        CreateMap<User, RegisterResponseDto>()
            .ForMember(dest => dest.FullName, opt => opt.MapFrom(src => $"{src.FirstName} {src.LastName}"));
    }
}
