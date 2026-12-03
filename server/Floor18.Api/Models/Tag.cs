using System.Text.Json.Serialization;

namespace Floor18.Api.Models;

public class Tag
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;

    [JsonIgnore] public List<Topic> Topics { get; set; } = new();
}