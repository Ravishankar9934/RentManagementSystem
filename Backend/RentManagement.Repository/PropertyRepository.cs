using System.Data;
using Dapper;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;
using RentManagement.Models.DTOs;

namespace RentManagement.Repository;

public class PropertyRepository : IPropertyRepository
{
    private readonly string _connectionString;

    public PropertyRepository(IConfiguration configuration)
    {
        _connectionString = configuration.GetConnectionString("DefaultConnection")!;
    }

    public async Task<IEnumerable<PropertyDto>> GetAllPropertiesAsync()
    {
        using IDbConnection db = new SqlConnection(_connectionString);
        var sql = "SELECT Id, Name, Address, OwnerName FROM Properties ORDER BY Name";
        return await db.QueryAsync<PropertyDto>(sql);
    }

    public async Task<bool> CreatePropertyAsync(CreatePropertyDto newProperty)
    {
        using IDbConnection db = new SqlConnection(_connectionString);
        var sql = @"
            INSERT INTO Properties (Name, Address, OwnerName) 
            VALUES (@Name, @Address, @OwnerName)";
        
        var rows = await db.ExecuteAsync(sql, newProperty);
        return rows > 0;
    }
}