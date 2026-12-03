namespace Floor18.Api.DTOs;

public class CreateCommentRequest
{
    public string Content { get; set; } = string.Empty;
    public int TopicId { get; set; }
    public int AuthorId { get; set; }
    public int? ParentCommentId { get; set; }
    public List<int> ImageIds { get; set; } = new();
}

public class UpdateCommentRequest
{
    public int UserId { get; set; }
    public string Content { get; set; } = string.Empty;
    public List<int> ImageIds { get; set; } = new();
}