using RentManagement.Models.DTOs;

namespace RentManagement.Manager;

public interface ITenantManager
{
    Task<IEnumerable<TenantDto>> GetAllTenantsAsync();
    Task<bool> CreateTenantAsync(CreateTenantDto newTenant);
}