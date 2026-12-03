namespace Floor18.Api.DTOs;

public class ReactionTypeResponse
{
    public int Id { get; set; }
    public string Code { get; set; } = string.Empty;
    public string Label { get; set; } = string.Empty;
    public string Emoji { get; set; } = string.Empty;
}

public class ReactionSummaryDto
{
    public int ReactionTypeId { get; set; }
    public string Code { get; set; } = string.Empty;
    public string Emoji { get; set; } = string.Empty;
    public int Count { get; set; }
}

public class ImageItemDto
{
    public int Id { get; set; }
    public string FileUrl { get; set; } = string.Empty;
    public int SortOrder { get; set; }
}

public class TopicListItemResponse
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string ContentPreview { get; set; } = string.Empty;
    public int Views { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime? UpdatedAt { get; set; }
    public string CategoryName { get; set; } = string.Empty;
    public string CategorySlug { get; set; } = string.Empty;
    public int AuthorId { get; set; }
    public string AuthorDisplayName { get; set; } = string.Empty;
    public string? ThumbnailUrl { get; set; }
    public List<string> Tags { get; set; } = new();
    public int CommentCount { get; set; }
    public int ReactionCount { get; set; }
}

public class CommentNodeResponse
{
    public int Id { get; set; }
    public string Content { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
    public DateTime? UpdatedAt { get; set; }
    public int AuthorId { get; set; }
    public string AuthorDisplayName { get; set; } = string.Empty;
    public int? ParentCommentId { get; set; }
    public List<ImageItemDto> Images { get; set; } = new();
    public List<ReactionSummaryDto> Reactions { get; set; } = new();
    public int? CurrentUserReactionTypeId { get; set; }
    public List<CommentNodeResponse> Replies { get; set; } = new();
}

public class TopicDetailResponse
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public int Views { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime? UpdatedAt { get; set; }
    public int CategoryId { get; set; }
    public string CategoryName { get; set; } = string.Empty;
    public string CategorySlug { get; set; } = string.Empty;
    public int AuthorId { get; set; }
    public string AuthorDisplayName { get; set; } = string.Empty;
    public List<string> Tags { get; set; } = new();
    public List<ImageItemDto> Images { get; set; } = new();
    public List<ReactionSummaryDto> Reactions { get; set; } = new();
    public int? CurrentUserReactionTypeId { get; set; }
    public List<CommentNodeResponse> Comments { get; set; } = new();
}

public class CreateTopicRequest
{
    public string Title { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public int CategoryId { get; set; }
    public int AuthorId { get; set; }
    public List<string> Tags { get; set; } = new();
    public List<int> ImageIds { get; set; } = new();
}

public class ReactRequest
{
    public int UserId { get; set; }
    public int ReactionTypeId { get; set; }
}

public class TagResponse
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public int TopicCount { get; set; }
}

public class UpdateTopicRequest
{
    public int UserId { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public int CategoryId { get; set; }
    public List<string> Tags { get; set; } = new();
    public List<int> ImageIds { get; set; } = new();
}