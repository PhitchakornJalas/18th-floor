using System.Text.Json.Serialization;

namespace Floor18.Api.Models;

public class CommentImage
{
    public int CommentId { get; set; }
    [JsonIgnore] public Comment? Comment { get; set; }

    public int ImageId { get; set; }
    public Image? Image { get; set; }

    public int SortOrder { get; set; } = 0;
}