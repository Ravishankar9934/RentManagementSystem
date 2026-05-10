namespace RentManagement.Models.DTOs;

public class CreateRentDto
{
    // Notice there is no 'Id' or 'Status' here, because SQL generates those!
    public int PropertyId { get; set; }
    public int TenantId { get; set; }
    public decimal AmountDue { get; set; }
    public DateTime DueDate { get; set; }
    public bool IsPaid { get; set; }
}