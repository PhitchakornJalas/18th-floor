using System.Text.Json.Serialization;

namespace Floor18.Api.Models;

public class Reaction
{
    public int Id { get; set; }

    public int ReactionTypeId { get; set; }
    public ReactionType? ReactionType { get; set; }

    public int UserId { get; set; }
    [JsonIgnore] public User? User { get; set; }

    public int? TopicId { get; set; }
    [JsonIgnore] public Topic? Topic { get; set; }

    public int? CommentId { get; set; }
    [JsonIgnore] public Comment? Comment { get; set; }
}