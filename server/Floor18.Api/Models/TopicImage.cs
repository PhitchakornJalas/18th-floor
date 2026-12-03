using System.Text.Json.Serialization;

namespace Floor18.Api.Models;

public class TopicImage
{
    public int TopicId { get; set; }
    [JsonIgnore] public Topic? Topic { get; set; }

    public int ImageId { get; set; }
    public Image? Image { get; set; }

    public int SortOrder { get; set; } = 0;
}