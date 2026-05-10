namespace RentManagement.Models.Entities;

public class RentEntity
{
    public int Id { get; set; }
    public int PropertyId { get; set; }  // Foreign Key to Property
    public int TenantId { get; set; }    // Foreign Key to Tenant
    public decimal AmountDue { get; set; }
    public DateTime DueDate { get; set; }
    public bool IsPaid { get; set; }
    
    // Audit fields 
    public DateTime CreatedAt { get; set; }
    public string CreatedBy { get; set; } = string.Empty;
}