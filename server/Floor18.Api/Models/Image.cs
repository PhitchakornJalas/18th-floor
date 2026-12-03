using System.Text.Json.Serialization;

namespace Floor18.Api.Models;

public class Image
{
    public int Id { get; set; }
    public string FileName { get; set; } = string.Empty;
    public string FileUrl { get; set; } = string.Empty;
    public DateTime UploadedAt { get; set; } = DateTime.UtcNow;

    [JsonIgnore] public List<Category> Categories { get; set; } = new();
    [JsonIgnore] public List<TopicImage> TopicImages { get; set; } = new();
    [JsonIgnore] public List<CommentImage> CommentImages { get; set; } = new();
}