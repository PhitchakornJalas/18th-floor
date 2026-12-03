using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Floor18.Api.Data;
using Floor18.Api.DTOs;
using Floor18.Api.Models;

namespace Floor18.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TopicsController : ControllerBase
{
    private readonly AppDbContext _context;

    public TopicsController(AppDbContext context)
    {
        _context = context;
    }

    // 1. GET: api/topics/reaction-types (ดึงรายการอีโมจิความรู้สึกทั้งหมด)
    [HttpGet("reaction-types")]
    public async Task<ActionResult<IEnumerable<ReactionTypeResponse>>> GetReactionTypes()
    {
        var types = await _context.ReactionTypes
            .OrderBy(rt => rt.Id)
            .Select(rt => new ReactionTypeResponse
            {
                Id = rt.Id,
                Code = rt.Code,
                Label = rt.Label,
                Emoji = rt.Emoji
            })
            .ToListAsync();

        return Ok(types);
    }

    // 1.5 GET: api/topics/tags (ดึงรายการแท็กทั้งหมดพร้อมจำนวนกระทู้ เรียงตามความนิยม)
    [HttpGet("tags")]
    public async Task<ActionResult<IEnumerable<TagResponse>>> GetTags()
    {
        var tags = await _context.Tags
            .Select(t => new TagResponse
            {
                Id = t.Id,
                Name = t.Name,
                TopicCount = t.Topics.Count
            })
            .OrderByDescending(t => t.TopicCount)
            .ThenBy(t => t.Name)
            .ToListAsync();

        return Ok(tags);
    }

    // 2. GET: api/topics?category=dev&tag=dotnet&search=ef&sort=popular
    [HttpGet]
    public async Task<ActionResult<IEnumerable<TopicListItemResponse>>> GetTopics(
        [FromQuery] string? category,
        [FromQuery] string? tag,
        [FromQuery] string? search,
        [FromQuery] string? sort = "latest")
    {
        var query = _context.Topics
            .Include(t => t.Category)
            .Include(t => t.Author)
            .Include(t => t.Tags)
            .Include(t => t.TopicImages).ThenInclude(ti => ti.Image)
            .Include(t => t.Comments)
            .Include(t => t.Reactions)
            .AsQueryable();

        if (!string.IsNullOrWhiteSpace(category))
        {
            var slug = category.Trim().ToLower();
            query = query.Where(t => t.Category != null && t.Category.Slug == slug);
        }

        if (!string.IsNullOrWhiteSpace(tag))
        {
            var tagName = tag.Trim().ToLower();
            query = query.Where(t => t.Tags.Any(tg => tg.Name.ToLower() == tagName));
        }

        if (!string.IsNullOrWhiteSpace(search))
        {
            var keyword = search.Trim().ToLower();
            query = query.Where(t =>
                t.Title.ToLower().Contains(keyword) ||
                t.Content.ToLower().Contains(keyword) ||
                t.Tags.Any(tg => tg.Name.ToLower().Contains(keyword)));
        }

        query = sort?.ToLower() == "popular"
            ? query.OrderByDescending(t => t.Views).ThenByDescending(t => t.CreatedAt)
            : query.OrderByDescending(t => t.CreatedAt);

        var topics = await query.ToListAsync();

        var result = topics.Select(t => new TopicListItemResponse
        {
            Id = t.Id,
            Title = t.Title,
            ContentPreview = t.Content.Length > 140 ? t.Content[..140] + "..." : t.Content,
            Views = t.Views,
            CreatedAt = t.CreatedAt,
            UpdatedAt = t.UpdatedAt,
            CategoryName = t.Category?.Name ?? string.Empty,
            CategorySlug = t.Category?.Slug ?? string.Empty,
            AuthorId = t.AuthorId,
            AuthorDisplayName = t.Author?.DisplayName ?? "ไม่ระบุตัวตน",
            ThumbnailUrl = t.TopicImages
                .OrderBy(ti => ti.SortOrder)
                .Select(ti => ti.Image?.FileUrl)
                .FirstOrDefault(),
            Tags = t.Tags.Select(tg => tg.Name).ToList(),
            CommentCount = t.Comments.Count,
            ReactionCount = t.Reactions.Count
        });

        return Ok(result);
    }

    // 3. GET: api/topics/{id}?userId=1 (อ่านรายละเอียดกระทู้ + บวกยอดวิว + คอมเมนต์ซ้อนชั้น)
    [HttpGet("{id}")]
    public async Task<ActionResult<TopicDetailResponse>> GetTopicById(int id, [FromQuery] int? userId)
    {
        var topic = await _context.Topics
            .Include(t => t.Category)
            .Include(t => t.Author)
            .Include(t => t.Tags)
            .Include(t => t.TopicImages).ThenInclude(ti => ti.Image)
            .Include(t => t.Reactions).ThenInclude(r => r.ReactionType)
            .Include(t => t.Comments).ThenInclude(c => c.Author)
            .Include(t => t.Comments).ThenInclude(c => c.CommentImages).ThenInclude(ci => ci.Image)
            .Include(t => t.Comments).ThenInclude(c => c.Reactions).ThenInclude(r => r.ReactionType)
            .FirstOrDefaultAsync(t => t.Id == id);

        if (topic == null)
        {
            return NotFound(new { message = "ไม่พบกระทู้ที่ต้องการ" });
        }

        // บวกยอดเข้าชม (Views)
        topic.Views += 1;
        await _context.SaveChangesAsync();

        // สร้างโครงสร้างคอมเมนต์แบบ Nested Tree (รองรับตอบกลับซ้อนหลายชั้น)
        var commentLookup = topic.Comments
            .OrderBy(c => c.CreatedAt)
            .ToDictionary(c => c.Id, c => new CommentNodeResponse
            {
                Id = c.Id,
                Content = c.Content,
                CreatedAt = c.CreatedAt,
                UpdatedAt = c.UpdatedAt,
                AuthorId = c.AuthorId,
                AuthorDisplayName = c.Author?.DisplayName ?? "ไม่ระบุตัวตน",
                ParentCommentId = c.ParentCommentId,
                Images = c.CommentImages
                    .OrderBy(ci => ci.SortOrder)
                    .Where(ci => ci.Image != null)
                    .Select(ci => new ImageItemDto
                    {
                        Id = ci.ImageId,
                        FileUrl = ci.Image!.FileUrl,
                        SortOrder = ci.SortOrder
                    })
                    .ToList(),
                Reactions = GroupReactions(c.Reactions),
                CurrentUserReactionTypeId = userId.HasValue
                    ? c.Reactions.FirstOrDefault(r => r.UserId == userId.Value)?.ReactionTypeId
                    : null
            });

        var rootComments = new List<CommentNodeResponse>();
        foreach (var node in commentLookup.Values)
        {
            if (node.ParentCommentId.HasValue && commentLookup.TryGetValue(node.ParentCommentId.Value, out var parentNode))
            {
                parentNode.Replies.Add(node);
            }
            else
            {
                rootComments.Add(node);
            }
        }

        var response = new TopicDetailResponse
        {
            Id = topic.Id,
            Title = topic.Title,
            Content = topic.Content,
            Views = topic.Views,
            CreatedAt = topic.CreatedAt,
            UpdatedAt = topic.UpdatedAt,
            CategoryId = topic.CategoryId,
            CategoryName = topic.Category?.Name ?? string.Empty,
            CategorySlug = topic.Category?.Slug ?? string.Empty,
            AuthorId = topic.AuthorId,
            AuthorDisplayName = topic.Author?.DisplayName ?? "ไม่ระบุตัวตน",
            Tags = topic.Tags.Select(tg => tg.Name).ToList(),
            Images = topic.TopicImages
                .OrderBy(ti => ti.SortOrder)
                .Where(ti => ti.Image != null)
                .Select(ti => new ImageItemDto
                {
                    Id = ti.ImageId,
                    FileUrl = ti.Image!.FileUrl,
                    SortOrder = ti.SortOrder
                })
                .ToList(),
            Reactions = GroupReactions(topic.Reactions),
            CurrentUserReactionTypeId = userId.HasValue
                ? topic.Reactions.FirstOrDefault(r => r.UserId == userId.Value)?.ReactionTypeId
                : null,
            Comments = rootComments
        };

        return Ok(response);
    }

    // 4. POST: api/topics (สร้างกระทู้ใหม่ + สร้าง/ผูก Tags + ผูกรูปภาพ)
    [HttpPost]
    public async Task<ActionResult> CreateTopic([FromBody] CreateTopicRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Title) || string.IsNullOrWhiteSpace(request.Content))
        {
            return BadRequest(new { message = "กรุณากรอกหัวข้อและเนื้อหากระทู้" });
        }

        var categoryExists = await _context.Categories.AnyAsync(c => c.Id == request.CategoryId);
        if (!categoryExists)
        {
            return BadRequest(new { message = "ไม่พบหมวดหมู่ห้องพูดคุยที่เลือก" });
        }

        var authorExists = await _context.Users.AnyAsync(u => u.Id == request.AuthorId);
        if (!authorExists)
        {
            return BadRequest(new { message = "ไม่พบข้อมูลผู้ตั้งกระทู้" });
        }

        var newTopic = new Topic
        {
            Title = request.Title.Trim(),
            Content = request.Content.Trim(),
            CategoryId = request.CategoryId,
            AuthorId = request.AuthorId,
            CreatedAt = DateTime.UtcNow
        };

        // จัดการ Tags (ตัด # ออก, แปลงพิมพ์เล็ก, ค้นหาของเดิมหรือสร้างใหม่)
        var cleanedTagNames = request.Tags
            .Select(t => t.Trim().TrimStart('#').ToLower())
            .Where(t => !string.IsNullOrWhiteSpace(t))
            .Distinct()
            .ToList();

        if (cleanedTagNames.Count > 0)
        {
            var existingTags = await _context.Tags
                .Where(t => cleanedTagNames.Contains(t.Name.ToLower()))
                .ToListAsync();

            foreach (var tagName in cleanedTagNames)
            {
                var tag = existingTags.FirstOrDefault(t => t.Name.ToLower() == tagName);
                if (tag == null)
                {
                    tag = new Tag { Name = tagName };
                    _context.Tags.Add(tag);
                }
                newTopic.Tags.Add(tag);
            }
        }

        // ผูกรูปภาพเข้าตาราง TopicImages พร้อมลำดับ SortOrder
        if (request.ImageIds.Count > 0)
        {
            var validImageIds = await _context.Images
                .Where(i => request.ImageIds.Contains(i.Id))
                .Select(i => i.Id)
                .ToListAsync();

            for (int i = 0; i < request.ImageIds.Count; i++)
            {
                var imgId = request.ImageIds[i];
                if (validImageIds.Contains(imgId) && !newTopic.TopicImages.Any(ti => ti.ImageId == imgId))
                {
                    newTopic.TopicImages.Add(new TopicImage
                    {
                        ImageId = imgId,
                        SortOrder = i + 1
                    });
                }
            }
        }

        _context.Topics.Add(newTopic);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetTopicById), new { id = newTopic.Id }, new
        {
            id = newTopic.Id,
            message = "ตั้งกระทู้สำเร็จ"
        });
    }

    // 4.5 PUT: api/topics/{id} (แก้ไขกระทู้ของตัวเอง + อัปเดต Tags, Images และ UpdatedAt)
    [HttpPut("{id}")]
    public async Task<ActionResult> UpdateTopic(int id, [FromBody] UpdateTopicRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Title) || string.IsNullOrWhiteSpace(request.Content))
        {
            return BadRequest(new { message = "กรุณากรอกหัวข้อและเนื้อหากระทู้" });
        }

        var topic = await _context.Topics
            .Include(t => t.Tags)
            .Include(t => t.TopicImages)
            .FirstOrDefaultAsync(t => t.Id == id);

        if (topic == null) return NotFound(new { message = "ไม่พบกระทู้ที่ต้องการแก้ไข" });

        // ตรวจสอบสิทธิ์เจ้าของกระทู้
        if (topic.AuthorId != request.UserId)
        {
            return Forbid();
        }

        var categoryExists = await _context.Categories.AnyAsync(c => c.Id == request.CategoryId);
        if (!categoryExists) return BadRequest(new { message = "ไม่พบหมวดหมู่ห้องพูดคุยที่เลือก" });

        // อัปเดตข้อมูลหลักและเวลาแก้ไขล่าสุด
        topic.Title = request.Title.Trim();
        topic.Content = request.Content.Trim();
        topic.CategoryId = request.CategoryId;
        topic.UpdatedAt = DateTime.UtcNow;

        // อัปเดต Tags (ล้างความสัมพันธ์เดิมแล้วผูกชุดใหม่)
        topic.Tags.Clear();
        var cleanedTagNames = request.Tags
            .Select(t => t.Trim().TrimStart('#').ToLower())
            .Where(t => !string.IsNullOrWhiteSpace(t))
            .Distinct()
            .ToList();

        if (cleanedTagNames.Count > 0)
        {
            var existingTags = await _context.Tags
                .Where(t => cleanedTagNames.Contains(t.Name.ToLower()))
                .ToListAsync();

            foreach (var tagName in cleanedTagNames)
            {
                var tag = existingTags.FirstOrDefault(t => t.Name.ToLower() == tagName);
                if (tag == null)
                {
                    tag = new Tag { Name = tagName };
                    _context.Tags.Add(tag);
                }
                topic.Tags.Add(tag);
            }
        }

        // อัปเดต TopicImages (ล้างความสัมพันธ์รูปเดิมลง DB ก่อน แล้วค่อยผูกชุดใหม่)
        _context.TopicImages.RemoveRange(topic.TopicImages);
        await _context.SaveChangesAsync();

        if (request.ImageIds.Count > 0)
        {
            var distinctIds = request.ImageIds.Distinct().ToList();
            var validImageIds = await _context.Images
                .Where(i => distinctIds.Contains(i.Id))
                .Select(i => i.Id)
                .ToListAsync();

            int order = 1;
            foreach (var imgId in distinctIds)
            {
                if (validImageIds.Contains(imgId))
                {
                    _context.TopicImages.Add(new TopicImage
                    {
                        TopicId = topic.Id,
                        ImageId = imgId,
                        SortOrder = order++
                    });
                }
            }
        }

        await _context.SaveChangesAsync();

        return Ok(new
        {
            id = topic.Id,
            updatedAt = topic.UpdatedAt,
            message = "แก้ไขกระทู้เรียบร้อยแล้ว"
        });
    }

    // 5. POST: api/topics/{id}/react (กด / เปลี่ยน / ยกเลิก Reaction บนกระทู้)
    [HttpPost("{id}/react")]
    public async Task<ActionResult> ReactToTopic(int id, [FromBody] ReactRequest request)
    {
        var topicExists = await _context.Topics.AnyAsync(t => t.Id == id);
        if (!topicExists) return NotFound(new { message = "ไม่พบกระทู้" });

        var reactionTypeExists = await _context.ReactionTypes.AnyAsync(rt => rt.Id == request.ReactionTypeId);
        if (!reactionTypeExists) return BadRequest(new { message = "ประเภทความรู้สึกไม่ถูกต้อง" });

        var existing = await _context.Reactions
            .FirstOrDefaultAsync(r => r.TopicId == id && r.UserId == request.UserId);

        string action;
        if (existing == null)
        {
            _context.Reactions.Add(new Reaction
            {
                TopicId = id,
                UserId = request.UserId,
                ReactionTypeId = request.ReactionTypeId
            });
            action = "added";
        }
        else if (existing.ReactionTypeId == request.ReactionTypeId)
        {
            _context.Reactions.Remove(existing);
            action = "removed";
        }
        else
        {
            existing.ReactionTypeId = request.ReactionTypeId;
            action = "updated";
        }

        await _context.SaveChangesAsync();

        var updatedReactions = await _context.Reactions
            .Include(r => r.ReactionType)
            .Where(r => r.TopicId == id)
            .ToListAsync();

        return Ok(new
        {
            action,
            currentUserReactionTypeId = action == "removed" ? (int?)null : request.ReactionTypeId,
            reactions = GroupReactions(updatedReactions)
        });
    }

    // 6. DELETE: api/topics/{id}?userId=1 (ลบกระทู้ของตัวเอง)
    [HttpDelete("{id}")]
    public async Task<ActionResult> DeleteTopic(int id, [FromQuery] int userId)
    {
        var topic = await _context.Topics.FindAsync(id);
        if (topic == null) return NotFound(new { message = "ไม่พบกระทู้" });

        if (topic.AuthorId != userId)
        {
            return Forbid();
        }

        _context.Topics.Remove(topic);
        await _context.SaveChangesAsync();

        return Ok(new { message = "ลบกระทู้เรียบร้อยแล้ว" });
    }

    private static List<ReactionSummaryDto> GroupReactions(IEnumerable<Reaction> reactions)
    {
        return reactions
            .Where(r => r.ReactionType != null)
            .GroupBy(r => new
            {
                r.ReactionTypeId,
                r.ReactionType!.Code,
                r.ReactionType.Emoji
            })
            .Select(g => new ReactionSummaryDto
            {
                ReactionTypeId = g.Key.ReactionTypeId,
                Code = g.Key.Code,
                Emoji = g.Key.Emoji,
                Count = g.Count()
            })
            .OrderByDescending(x => x.Count)
            .ToList();
    }
}