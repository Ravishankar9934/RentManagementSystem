using RentManagement.Models.DTOs;

namespace RentManagement.Manager;

public interface IRentManager
{
    Task<IEnumerable<RentDto>> GetRentsAsync(RentFilterDto filter);
    
    // We will add the Report Generation method here later!
    Task<bool> CreateRentAsync(CreateRentDto rentToCreate);
}