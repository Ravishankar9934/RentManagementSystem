using System.Data;
using Dapper;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;
using RentManagement.Models.DTOs;

namespace RentManagement.Repository;

public class TenantRepository : ITenantRepository
{
    private readonly string _connectionString;

    public TenantRepository(IConfiguration configuration)
    {
        _connectionString = configuration.GetConnectionString("DefaultConnection")!;
    }

    public async Task<IEnumerable<TenantDto>> GetAllTenantsAsync()
    {
        using IDbConnection db = new SqlConnection(_connectionString);
        var sql = "SELECT Id, FirstName, LastName, Email, Phone FROM Tenants ORDER BY FirstName";
        return await db.QueryAsync<TenantDto>(sql);
    }

    public async Task<bool> CreateTenantAsync(CreateTenantDto newTenant)
    {
        using IDbConnection db = new SqlConnection(_connectionString);
        var sql = @"
            INSERT INTO Tenants (FirstName, LastName, Email, Phone) 
            VALUES (@FirstName, @LastName, @Email, @Phone)";
        
        var rows = await db.ExecuteAsync(sql, newTenant);
        return rows > 0;
    }
}