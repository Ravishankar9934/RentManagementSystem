using RentManagement.Models.DTOs;
using RentManagement.Repository;

namespace RentManagement.Manager;

public class PropertyManager : IPropertyManager
{
    private readonly IPropertyRepository _propertyRepository;

    // Inject the Repository into the Manager
    public PropertyManager(IPropertyRepository propertyRepository)
    {
        _propertyRepository = propertyRepository;
    }

    public async Task<IEnumerable<PropertyDto>> GetAllPropertiesAsync()
    {
        // For a simple GET, the manager just passes the request to the repository.
        // But if you needed to say "Only return active properties", that logic goes here.
        return await _propertyRepository.GetAllPropertiesAsync();
    }

    public async Task<bool> CreatePropertyAsync(CreatePropertyDto newProperty)
    {
        // Business Logic & Data Sanitization
        if (string.IsNullOrWhiteSpace(newProperty.Name))
            throw new ArgumentException("Property Name cannot be empty.");

        if (string.IsNullOrWhiteSpace(newProperty.OwnerName))
            throw new ArgumentException("Owner Name cannot be empty.");

        // Trim accidental white spaces from the UI before saving to SQL
        newProperty.Name = newProperty.Name.Trim();
        newProperty.Address = newProperty.Address.Trim();
        newProperty.OwnerName = newProperty.OwnerName.Trim();

        return await _propertyRepository.CreatePropertyAsync(newProperty);
    }
}