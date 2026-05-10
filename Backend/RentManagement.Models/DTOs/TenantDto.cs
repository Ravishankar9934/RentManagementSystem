namespace RentManagement.Models.DTOs;

public class TenantDto
{
    public int Id { get; set; }
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;

    // Helper for the UI dropdowns
    public string FullName => $"{FirstName} {LastName}"; 
}