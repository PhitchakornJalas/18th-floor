using System.Text.Json.Serialization;

namespace Floor18.Api.Models;

public class User
{
    public int Id { get; set; }
    public string Username { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
    public string DisplayName { get; set; } = string.Empty;

    [JsonIgnore] public List<Topic> Topics { get; set; } = new();
    [JsonIgnore] public List<Comment> Comments { get; set; } = new();
    [JsonIgnore] public List<Reaction> Reactions { get; set; } = new();
}