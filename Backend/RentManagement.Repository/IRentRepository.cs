using RentManagement.Models.DTOs;

namespace RentManagement.Repository;

public interface IRentRepository
{
    // We pass in the Filter Payload from the UI, and return a List of DTOs
    Task<IEnumerable<RentDto>> GetRentsAsync(RentFilterDto filter);
    Task<bool> CreateRentAsync(CreateRentDto rentToCreate);
}