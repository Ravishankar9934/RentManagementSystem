using RentManagement.Models.DTOs;

namespace RentManagement.Repository;

public interface ITenantRepository
{
    Task<IEnumerable<TenantDto>> GetAllTenantsAsync();
    Task<bool> CreateTenantAsync(CreateTenantDto newTenant);
}