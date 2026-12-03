using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Floor18.Api.Data;
using Floor18.Api.DTOs;

namespace Floor18.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CategoriesController : ControllerBase
{
    private readonly AppDbContext _context;

    public CategoriesController(AppDbContext context)
    {
        _context = context;
    }

    // 1. GET: api/categories (ดึงรายชื่อห้องพูดคุยทั้งหมด + รูปปก + จำนวนกระทู้)
    [HttpGet]
    public async Task<ActionResult<IEnumerable<CategoryResponse>>> GetCategories()
    {
        var categories = await _context.Categories
            .Include(c => c.CoverImage)
            .OrderBy(c => c.Id)
            .Select(c => new CategoryResponse
            {
                Id = c.Id,
                Name = c.Name,
                Slug = c.Slug,
                CoverImageUrl = c.CoverImage != null ? c.CoverImage.FileUrl : null,
                TopicCount = c.Topics.Count
            })
            .ToListAsync();

        return Ok(categories);
    }

    // 2. GET: api/categories/{slug} (ดึงข้อมูลห้องพูดคุยจาก Slug เช่น general, dev)
    [HttpGet("{slug}")]
    public async Task<ActionResult<CategoryResponse>> GetCategoryBySlug(string slug)
    {
        var category = await _context.Categories
            .Include(c => c.CoverImage)
            .Where(c => c.Slug == slug.ToLower())
            .Select(c => new CategoryResponse
            {
                Id = c.Id,
                Name = c.Name,
                Slug = c.Slug,
                CoverImageUrl = c.CoverImage != null ? c.CoverImage.FileUrl : null,
                TopicCount = c.Topics.Count
            })
            .FirstOrDefaultAsync();

        if (category == null)
        {
            return NotFound(new { message = $"ไม่พบห้องพูดคุย '{slug}'" });
        }

        return Ok(category);
    }
}