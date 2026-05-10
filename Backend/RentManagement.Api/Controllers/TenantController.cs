using Microsoft.AspNetCore.Mvc;
using RentManagement.Manager;
using RentManagement.Models.DTOs;

namespace RentManagement.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TenantController : ControllerBase
{
    private readonly ITenantManager _tenantManager;

    public TenantController(ITenantManager tenantManager)
    {
        _tenantManager = tenantManager;
    }

    [HttpGet]
    public async Task<IActionResult> GetTenants()
    {
        try
        {
            var tenants = await _tenantManager.GetAllTenantsAsync();
            return Ok(tenants);
        }
        catch (Exception)
        {
            return StatusCode(500, "An error occurred while fetching tenants.");
        }
    }

    [HttpPost]
    public async Task<IActionResult> CreateTenant([FromBody] CreateTenantDto tenant)
    {
        try
        {
            var success = await _tenantManager.CreateTenantAsync(tenant);
            if (success) return Ok(new { Message = "Tenant created successfully!" });
            return BadRequest("Failed to create tenant.");
        }
        catch (ArgumentException ex)
        {
            return BadRequest(ex.Message); // Returns our validation errors
        }
        catch (Exception)
        {
            return StatusCode(500, "An error occurred while creating the tenant.");
        }
    }
}