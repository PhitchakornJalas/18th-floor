using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Floor18.Api.Data;
using Floor18.Api.DTOs;
using Floor18.Api.Models;

namespace Floor18.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CommentsController : ControllerBase
{
    private readonly AppDbContext _context;

    public CommentsController(AppDbContext context)
    {
        _context = context;
    }

    // 1. POST: api/comments (แสดงความคิดเห็นหลัก หรือตอบกลับคอมเมนต์ย่อย + แนบรูป)
    [HttpPost]
    public async Task<ActionResult> CreateComment([FromBody] CreateCommentRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Content))
        {
            return BadRequest(new { message = "กรุณากรอกข้อความแสดงความคิดเห็น" });
        }

        var topicExists = await _context.Topics.AnyAsync(t => t.Id == request.TopicId);
        if (!topicExists)
        {
            return NotFound(new { message = "ไม่พบกระทู้ที่ต้องการแสดงความคิดเห็น" });
        }

        var authorExists = await _context.Users.AnyAsync(u => u.Id == request.AuthorId);
        if (!authorExists)
        {
            return BadRequest(new { message = "ไม่พบข้อมูลผู้ใช้งาน" });
        }

        // ตรวจสอบกรณีตอบกลับคอมเมนต์ย่อย (ParentCommentId ต้องอยู่ในกระทู้เดียวกัน)
        if (request.ParentCommentId.HasValue)
        {
            var parentComment = await _context.Comments
                .FirstOrDefaultAsync(c => c.Id == request.ParentCommentId.Value);

            if (parentComment == null)
            {
                return BadRequest(new { message = "ไม่พบความคิดเห็นหลักที่ต้องการตอบกลับ" });
            }

            if (parentComment.TopicId != request.TopicId)
            {
                return BadRequest(new { message = "ไม่สามารถตอบกลับความคิดเห็นข้ามกระทู้ได้" });
            }
        }

        var newComment = new Comment
        {
            Content = request.Content.Trim(),
            TopicId = request.TopicId,
            AuthorId = request.AuthorId,
            ParentCommentId = request.ParentCommentId,
            CreatedAt = DateTime.UtcNow
        };

        // ผูกรูปภาพเข้าตาราง CommentImages พร้อมลำดับ SortOrder
        if (request.ImageIds.Count > 0)
        {
            var validImageIds = await _context.Images
                .Where(i => request.ImageIds.Contains(i.Id))
                .Select(i => i.Id)
                .ToListAsync();

            for (int i = 0; i < request.ImageIds.Count; i++)
            {
                var imgId = request.ImageIds[i];
                if (validImageIds.Contains(imgId) && !newComment.CommentImages.Any(ci => ci.ImageId == imgId))
                {
                    newComment.CommentImages.Add(new CommentImage
                    {
                        ImageId = imgId,
                        SortOrder = i + 1
                    });
                }
            }
        }

        _context.Comments.Add(newComment);
        await _context.SaveChangesAsync();

        // โหลดข้อมูลครบถ้วนส่งกลับไปให้ Frontend แปะลง State ได้ทันทีโดยไม่ต้องโหลดหน้าใหม่
        var created = await _context.Comments
            .Include(c => c.Author)
            .Include(c => c.CommentImages).ThenInclude(ci => ci.Image)
            .FirstAsync(c => c.Id == newComment.Id);

        return Ok(new CommentNodeResponse
        {
            Id = created.Id,
            Content = created.Content,
            CreatedAt = created.CreatedAt,
            UpdatedAt = created.UpdatedAt,
            AuthorId = created.AuthorId,
            AuthorDisplayName = created.Author?.DisplayName ?? "ไม่ระบุตัวตน",
            ParentCommentId = created.ParentCommentId,
            Images = created.CommentImages
                .OrderBy(ci => ci.SortOrder)
                .Where(ci => ci.Image != null)
                .Select(ci => new ImageItemDto
                {
                    Id = ci.ImageId,
                    FileUrl = ci.Image!.FileUrl,
                    SortOrder = ci.SortOrder
                })
                .ToList(),
            Reactions = new List<ReactionSummaryDto>(),
            CurrentUserReactionTypeId = null,
            Replies = new List<CommentNodeResponse>()
        });
    }

    // 1.5 PUT: api/comments/{id} (แก้ไขคอมเมนต์ของตัวเอง + อัปเดต Images และ UpdatedAt)
    [HttpPut("{id}")]
    public async Task<ActionResult> UpdateComment(int id, [FromBody] UpdateCommentRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Content))
        {
            return BadRequest(new { message = "กรุณากรอกข้อความแสดงความคิดเห็น" });
        }

        var comment = await _context.Comments
            .Include(c => c.CommentImages)
            .FirstOrDefaultAsync(c => c.Id == id);

        if (comment == null) return NotFound(new { message = "ไม่พบความคิดเห็นที่ต้องการแก้ไข" });

        // ตรวจสอบสิทธิ์เจ้าของคอมเมนต์
        if (comment.AuthorId != request.UserId)
        {
            return Forbid();
        }

        comment.Content = request.Content.Trim();
        comment.UpdatedAt = DateTime.UtcNow;

        // อัปเดต CommentImages (ล้างของเดิมลง DB ก่อน แล้วค่อยผูกชุดใหม่)
        _context.CommentImages.RemoveRange(comment.CommentImages);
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
                    _context.CommentImages.Add(new CommentImage
                    {
                        CommentId = comment.Id,
                        ImageId = imgId,
                        SortOrder = order++
                    });
                }
            }
        }

        await _context.SaveChangesAsync();

        return Ok(new
        {
            id = comment.Id,
            content = comment.Content,
            updatedAt = comment.UpdatedAt,
            message = "แก้ไขความคิดเห็นเรียบร้อยแล้ว"
        });
    }

    // 2. POST: api/comments/{id}/react (กด / เปลี่ยน / ยกเลิก Reaction บนคอมเมนต์)
    [HttpPost("{id}/react")]
    public async Task<ActionResult> ReactToComment(int id, [FromBody] ReactRequest request)
    {
        var commentExists = await _context.Comments.AnyAsync(c => c.Id == id);
        if (!commentExists) return NotFound(new { message = "ไม่พบความคิดเห็น" });

        var reactionTypeExists = await _context.ReactionTypes.AnyAsync(rt => rt.Id == request.ReactionTypeId);
        if (!reactionTypeExists) return BadRequest(new { message = "ประเภทความรู้สึกไม่ถูกต้อง" });

        var existing = await _context.Reactions
            .FirstOrDefaultAsync(r => r.CommentId == id && r.UserId == request.UserId);

        string action;
        if (existing == null)
        {
            _context.Reactions.Add(new Reaction
            {
                CommentId = id,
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
            .Where(r => r.CommentId == id)
            .ToListAsync();

        var summary = updatedReactions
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

        return Ok(new
        {
            action,
            currentUserReactionTypeId = action == "removed" ? (int?)null : request.ReactionTypeId,
            reactions = summary
        });
    }

    // 3. DELETE: api/comments/{id}?userId=1 (ลบคอมเมนต์ของตัวเอง)
    [HttpDelete("{id}")]
    public async Task<ActionResult> DeleteComment(int id, [FromQuery] int userId)
    {
        var comment = await _context.Comments.FindAsync(id);
        if (comment == null) return NotFound(new { message = "ไม่พบความคิดเห็น" });

        if (comment.AuthorId != userId)
        {
            return Forbid();
        }

        _context.Comments.Remove(comment);
        await _context.SaveChangesAsync();

        return Ok(new { message = "ลบความคิดเห็นเรียบร้อยแล้ว" });
    }
}