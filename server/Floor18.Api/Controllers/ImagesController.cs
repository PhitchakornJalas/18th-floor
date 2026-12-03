using Microsoft.AspNetCore.Mvc;
using Floor18.Api.Data;
using Floor18.Api.Models;

namespace Floor18.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ImagesController : ControllerBase
{
    private readonly AppDbContext _context;
    private readonly IWebHostEnvironment _env;

    private static readonly string[] AllowedExtensions = { ".jpg", ".jpeg", ".png", ".gif", ".webp" };
    private const long MaxFileSizeBytes = 5 * 1024 * 1024; // จำกัดขนาดไฟล์ละไม่เกิน 5 MB

    public ImagesController(AppDbContext context, IWebHostEnvironment env)
    {
        _context = context;
        _env = env;
    }

    // 1. POST: api/images/upload (อัปโหลดรูปภาพ 1 ไฟล์)
    [HttpPost("upload")]
    public async Task<ActionResult> UploadSingle(IFormFile file)
    {
        if (file == null || file.Length == 0)
        {
            return BadRequest(new { message = "กรุณาเลือกไฟล์รูปภาพ" });
        }

        if (file.Length > MaxFileSizeBytes)
        {
            return BadRequest(new { message = "ขนาดไฟล์ต้องไม่เกิน 5 MB" });
        }

        var ext = Path.GetExtension(file.FileName).ToLowerInvariant();
        if (!AllowedExtensions.Contains(ext))
        {
            return BadRequest(new { message = "รองรับเฉพาะไฟล์ .jpg, .jpeg, .png, .gif และ .webp เท่านั้น" });
        }

        var savedImage = await SaveFileAsync(file, ext);
        _context.Images.Add(savedImage);
        await _context.SaveChangesAsync();

        return Ok(new
        {
            id = savedImage.Id,
            fileName = savedImage.FileName,
            fileUrl = savedImage.FileUrl
        });
    }

    // 2. POST: api/images/upload-multiple (อัปโหลดหลายรูปพร้อมกันสำหรับ Topic / Comment)
    [HttpPost("upload-multiple")]
    public async Task<ActionResult> UploadMultiple(List<IFormFile> files)
    {
        if (files == null || files.Count == 0)
        {
            return BadRequest(new { message = "กรุณาเลือกไฟล์รูปภาพอย่างน้อย 1 ไฟล์" });
        }

        var uploadedImages = new List<Image>();

        foreach (var file in files)
        {
            if (file.Length == 0) continue;

            if (file.Length > MaxFileSizeBytes)
            {
                return BadRequest(new { message = $"ไฟล์ '{file.FileName}' มีขนาดเกิน 5 MB" });
            }

            var ext = Path.GetExtension(file.FileName).ToLowerInvariant();
            if (!AllowedExtensions.Contains(ext))
            {
                return BadRequest(new { message = $"ไฟล์ '{file.FileName}' ไม่ใช่ประเภทไฟล์รูปภาพที่รองรับ" });
            }

            var savedImage = await SaveFileAsync(file, ext);
            uploadedImages.Add(savedImage);
        }

        _context.Images.AddRange(uploadedImages);
        await _context.SaveChangesAsync();

        return Ok(uploadedImages.Select(img => new
        {
            id = img.Id,
            fileName = img.FileName,
            fileUrl = img.FileUrl
        }));
    }

    private async Task<Image> SaveFileAsync(IFormFile file, string ext)
    {
        // ป้องกันกรณีโปรเจกต์ยังไม่มีโฟลเดอร์ wwwroot
        var webRoot = _env.WebRootPath ?? Path.Combine(_env.ContentRootPath, "wwwroot");
        var uploadsFolder = Path.Combine(webRoot, "uploads");

        if (!Directory.Exists(uploadsFolder))
        {
            Directory.CreateDirectory(uploadsFolder);
        }

        // ตั้งชื่อไฟล์ใหม่ด้วย Guid ป้องกันชื่อซ้ำหรือภาษาไทยเพี้ยน
        var uniqueFileName = $"{Guid.NewGuid()}{ext}";
        var physicalPath = Path.Combine(uploadsFolder, uniqueFileName);

        using (var stream = new FileStream(physicalPath, FileMode.Create))
        {
            await file.CopyToAsync(stream);
        }

        return new Image
        {
            FileName = file.FileName,
            FileUrl = $"/uploads/{uniqueFileName}",
            UploadedAt = DateTime.UtcNow
        };
    }
}