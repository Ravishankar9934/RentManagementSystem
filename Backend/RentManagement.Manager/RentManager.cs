using RentManagement.Models.DTOs;
using RentManagement.Repository;

namespace RentManagement.Manager;

public class RentManager : IRentManager
{
    private readonly IRentRepository _rentRepository;

    // We inject the Repository into the Manager
    public RentManager(IRentRepository rentRepository)
    {
        _rentRepository = rentRepository;
    }

    public async Task<IEnumerable<RentDto>> GetRentsAsync(RentFilterDto filter)
    {
        // Here is where Business Logic lives. 
        // Example: If a user tries to search for a date from the future, we could throw an error here.
        if (filter.FromDate > DateTime.UtcNow)
        {
            throw new ArgumentException("Cannot search for dates in the future.");
        }

        // Call the repository to get the data
        var rents = await _rentRepository.GetRentsAsync(filter);

        return rents;
    }
    public async Task<bool> CreateRentAsync(CreateRentDto rentToCreate)
    {
        // Business Logic: Prevent zero or negative rent
        if (rentToCreate.AmountDue <= 0) throw new ArgumentException("Amount due must be greater than zero.");

        return await _rentRepository.CreateRentAsync(rentToCreate);
    }
}