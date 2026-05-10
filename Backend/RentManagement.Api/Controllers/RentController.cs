using Microsoft.AspNetCore.Mvc;
using RentManagement.Manager;
using RentManagement.Models.DTOs;

namespace RentManagement.Api.Controllers;

[ApiController]
[Route("api/[controller]")] // This creates the route: /api/rent
public class RentController : ControllerBase
{
    private readonly IRentManager _rentManager;

    // Inject the Manager into the Controller
    public RentController(IRentManager rentManager)
    {
        _rentManager = rentManager;
    }

    [HttpGet]
    // [FromQuery] tells .NET to look at the URL (e.g., ?isPaid=true&searchTerm=John) 
    // and map those values directly into the RentFilterDto!
    public async Task<IActionResult> GetRents([FromQuery] RentFilterDto filter)
    {
        try
        {
            var rents = await _rentManager.GetRentsAsync(filter);
            return Ok(rents); // Returns HTTP 200 with the JSON data
        }
        catch (ArgumentException ex)
        {
            return BadRequest(ex.Message); // Returns HTTP 400 if business rules fail
        }
        catch (Exception ex)
        {
            // In production, we log this exception using Serilog or NLog
            return StatusCode(500, "An internal server error occurred.");
        }
    }

    [HttpPost]
    public async Task<IActionResult> CreateRent([FromBody] CreateRentDto rentToCreate)
    {
        try
        {
            var success = await _rentManager.CreateRentAsync(rentToCreate);
            if (success) return Ok(new { Message = "Rent created successfully!" });
            return BadRequest("Failed to create rent.");
        }
        catch (ArgumentException ex)
        {
            return BadRequest(ex.Message);
        }
    }
}