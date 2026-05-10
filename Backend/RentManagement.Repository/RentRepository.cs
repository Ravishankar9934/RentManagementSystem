using System.Data;
using Dapper;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;
using RentManagement.Models.DTOs;

namespace RentManagement.Repository;

public class RentRepository : IRentRepository
{
    private readonly string _connectionString;

    // We inject IConfiguration to grab the ConnectionString from appsettings.json later
    public RentRepository(IConfiguration configuration)
    {
        _connectionString = configuration.GetConnectionString("DefaultConnection")
            ?? throw new ArgumentNullException("Connection string is missing");
    }

    public async Task<IEnumerable<RentDto>> GetRentsAsync(RentFilterDto filter)
    {
        // 1. Open the connection inside a 'using' block so it automatically closes when done
        using IDbConnection db = new SqlConnection(_connectionString);

        // 2. Write the SQL Query with JOINs
        // Notice the @ variables. These prevent SQL Injection attacks.
        var sql = @"
            SELECT 
                r.Id, 
                p.Name AS PropertyName, 
                t.FirstName + ' ' + t.LastName AS TenantName, 
                r.AmountDue, 
                r.DueDate, 
                r.IsPaid
            FROM Rents r
            INNER JOIN Properties p ON r.PropertyId = p.Id
            INNER JOIN Tenants t ON r.TenantId = t.Id
            WHERE 1=1 "; // 1=1 is a trick to easily append AND clauses dynamically

        // 3. Dynamically build the WHERE clause based on the payload from Angular
        if (filter.IsPaid.HasValue)
        {
            sql += " AND r.IsPaid = @IsPaid ";
        }

        if (!string.IsNullOrWhiteSpace(filter.SearchTerm))
        {
            sql += " AND (p.Name LIKE @SearchTerm OR t.FirstName LIKE @SearchTerm OR t.LastName LIKE @SearchTerm) ";
            // Wrap in % for SQL LIKE statement
            filter.SearchTerm = $"%{filter.SearchTerm}%";
        }

        if (filter.FromDate.HasValue)
        {
            sql += " AND r.DueDate >= @FromDate ";
        }

        if (filter.ToDate.HasValue)
        {
            sql += " AND r.DueDate <= @ToDate ";
        }

        // 4. Execute the query using Dapper. 
        // Dapper automatically maps the SQL result columns to the properties in RentDto!
        return await db.QueryAsync<RentDto>(sql, filter);
    }
    public async Task<bool> CreateRentAsync(CreateRentDto rentToCreate)
    {
        using IDbConnection db = new SqlConnection(_connectionString);

        // We use parameterized queries (@) to prevent SQL Injection
        var sql = @"
        INSERT INTO Rents (PropertyId, TenantId, AmountDue, DueDate, IsPaid, CreatedAt, CreatedBy) 
        VALUES (@PropertyId, @TenantId, @AmountDue, @DueDate, @IsPaid, GETUTCDATE(), 'SystemAdmin')";

        // ExecuteAsync returns the number of rows affected. If it's > 0, it was successful.
        var rowsAffected = await db.ExecuteAsync(sql, rentToCreate);
        return rowsAffected > 0;
    }
}