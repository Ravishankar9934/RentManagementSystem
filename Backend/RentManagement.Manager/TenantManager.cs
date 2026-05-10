using RentManagement.Models.DTOs;
using RentManagement.Repository;

namespace RentManagement.Manager;

public class TenantManager : ITenantManager
{
    private readonly ITenantRepository _tenantRepository;

    public TenantManager(ITenantRepository tenantRepository)
    {
        _tenantRepository = tenantRepository;
    }

    public async Task<IEnumerable<TenantDto>> GetAllTenantsAsync()
    {
        return await _tenantRepository.GetAllTenantsAsync();
    }

    public async Task<bool> CreateTenantAsync(CreateTenantDto newTenant)
    {
        // Business Validation
        if (string.IsNullOrWhiteSpace(newTenant.FirstName) || string.IsNullOrWhiteSpace(newTenant.LastName))
            throw new ArgumentException("First and Last name are required.");

        if (string.IsNullOrWhiteSpace(newTenant.Email) || !newTenant.Email.Contains("@"))
            throw new ArgumentException("A valid Email is required.");

        // Sanitize data (clean up accidental spaces)
        newTenant.FirstName = newTenant.FirstName.Trim();
        newTenant.LastName = newTenant.LastName.Trim();
        newTenant.Email = newTenant.Email.Trim().ToLower(); // Normalize emails to lowercase

        return await _tenantRepository.CreateTenantAsync(newTenant);
    }
}