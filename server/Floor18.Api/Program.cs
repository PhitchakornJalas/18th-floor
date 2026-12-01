using Microsoft.EntityFrameworkCore;
using Floor18.Api.Data;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

// เชื่อมต่อ PostgreSQL จริงผ่าน Connection String
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod());
});

var app = builder.Build();

app.UseCors("AllowFrontend");
app.UseAuthorization();
app.MapControllers();

app.Run();