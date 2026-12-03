using System.Text.Json.Serialization;

namespace Floor18.Api.Models;

public class ReactionType
{
    public int Id { get; set; }
    public string Code { get; set; } = string.Empty;
    public string Label { get; set; } = string.Empty;
    public string Emoji { get; set; } = string.Empty;

    [JsonIgnore] public List<Reaction> Reactions { get; set; } = new();
}