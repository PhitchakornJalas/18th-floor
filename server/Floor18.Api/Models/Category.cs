using System.Text.Json.Serialization;

namespace Floor18.Api.Models;

public class Category
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Slug { get; set; } = string.Empty;

    public int? CoverImageId { get; set; }
    public Image? CoverImage { get; set; }

    [JsonIgnore] public List<Topic> Topics { get; set; } = new();
}