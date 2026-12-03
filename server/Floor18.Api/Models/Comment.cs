using System.Text.Json.Serialization;

namespace Floor18.Api.Models;

public class Comment
{
    public int Id { get; set; }
    public string Content { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? UpdatedAt { get; set; }

    public int TopicId { get; set; }
    [JsonIgnore] public Topic? Topic { get; set; }

    public int AuthorId { get; set; }
    public User? Author { get; set; }

    public int? ParentCommentId { get; set; }
    public List<Comment> Replies { get; set; } = new();
    public List<CommentImage> CommentImages { get; set; } = new();
    public List<Reaction> Reactions { get; set; } = new();
}