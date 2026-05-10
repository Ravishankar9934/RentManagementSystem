using RentManagement.Models.DTOs;

namespace RentManagement.Repository;

public interface IPropertyRepository
{
    Task<IEnumerable<PropertyDto>> GetAllPropertiesAsync();
    Task<bool> CreatePropertyAsync(CreatePropertyDto newProperty);
}