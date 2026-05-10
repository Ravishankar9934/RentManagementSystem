using RentManagement.Manager;
using RentManagement.Repository;

var builder = WebApplication.CreateBuilder(args);

// 1. Add API Controllers
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(); // Adds the Swagger UI for testing

// 2. Dependency Injection (The architecture glue)
// Rent Module
builder.Services.AddScoped<IRentRepository, RentRepository>();
builder.Services.AddScoped<IRentManager, RentManager>();

// Property Module
builder.Services.AddScoped<IPropertyRepository, PropertyRepository>();
builder.Services.AddScoped<IPropertyManager, PropertyManager>();

// Tenant Module
builder.Services.AddScoped<ITenantRepository, TenantRepository>();
builder.Services.AddScoped<ITenantManager, TenantManager>();

// 3. CORS Policy (Crucial for Angular)
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngularApp", policy =>
    {
        policy.WithOrigins("http://localhost:4200") // Angular's default local port
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

// Configure the HTTP pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(); // Allows you to test the API in your browser without Angular
}

app.UseCors("AllowAngularApp"); // Apply the CORS rule
app.UseAuthorization();
app.MapControllers();

app.Run();