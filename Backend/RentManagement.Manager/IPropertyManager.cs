using RentManagement.Models.DTOs;

namespace RentManagement.Manager;

public interface IPropertyManager
{
    Task<IEnumerable<PropertyDto>> GetAllPropertiesAsync();
    Task<bool> CreatePropertyAsync(CreatePropertyDto newProperty);
}