using Microsoft.AspNetCore.Mvc;
using RentManagement.Manager;
using RentManagement.Models.DTOs;

namespace RentManagement.Api.Controllers;

[ApiController]
[Route("api/[controller]")] // Automatically maps to: /api/property
public class PropertyController : ControllerBase
{
    private readonly IPropertyManager _propertyManager;

    // Inject the Manager (NOT the Repository!)
    public PropertyController(IPropertyManager propertyManager)
    {
        _propertyManager = propertyManager;
    }

    [HttpGet]
    public async Task<IActionResult> GetProperties()
    {
        try
        {
            var properties = await _propertyManager.GetAllPropertiesAsync();
            return Ok(properties); // Returns HTTP 200 with the JSON array
        }
        catch (Exception ex)
        {
            // In a real app, log the exception here
            return StatusCode(500, "An error occurred while fetching properties.");
        }
    }

    [HttpPost]
    public async Task<IActionResult> CreateProperty([FromBody] CreatePropertyDto property)
    {
        try
        {
            // Hand the payload to the Manager layer for validation and saving
            var success = await _propertyManager.CreatePropertyAsync(property);
            
            if (success) 
            {
                return Ok(new { Message = "Property created successfully!" });
            }
            
            return BadRequest("Failed to create property in the database.");
        }
        catch (ArgumentException ex) 
        {
            // This catches the exact business logic errors we wrote in PropertyManager.cs!
            return BadRequest(ex.Message); 
        }
        catch (Exception ex)
        {
            return StatusCode(500, "An error occurred while creating the property.");
        }
    }
}