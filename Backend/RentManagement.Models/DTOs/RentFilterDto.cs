namespace RentManagement.Models.DTOs;

public class RentFilterDto
{
    public string? SearchTerm { get; set; } 
    public bool? IsPaid { get; set; }       
    public DateTime? FromDate { get; set; }
    public DateTime? ToDate { get; set; }
}