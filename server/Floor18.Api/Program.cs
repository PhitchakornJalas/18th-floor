using Microsoft.EntityFrameworkCore;
using Floor18.Api.Data;

var builder = WebApplication.CreateBuilder(args);

// 1. เชื่อมต่อ PostgreSQL
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));

// 2. เปิด CORS ให้ React (Vite) เรียกใช้งานได้
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.WithOrigins("http://localhost:5173", "http://localhost:3000")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

builder.Services.AddControllers();

var app = builder.Build();

// 3. เปิดให้เบราว์เซอร์เข้าถึงไฟล์รูปใน wwwroot/uploads ผ่าน URL ได้
app.UseStaticFiles();

app.UseCors("AllowFrontend");

app.MapControllers();

app.Run();