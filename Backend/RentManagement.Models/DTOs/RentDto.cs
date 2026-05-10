namespace RentManagement.Models.DTOs;

public class RentDto
{
    public int Id { get; set; }
    public string PropertyName { get; set; } = string.Empty;
    public string TenantName { get; set; } = string.Empty;
    public decimal AmountDue { get; set; }
    public DateTime DueDate { get; set; }
    
    // We must include this so Dapper can map the SQL column here
    public bool IsPaid { get; set; } 
    
    // Now C# knows what IsPaid is, and can compute the Status for Angular
    public string Status => IsPaid ? "Paid" : "Pending"; 
}