using Microsoft.EntityFrameworkCore;
using Floor18.Api.Models;

namespace Floor18.Api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<User> Users => Set<User>();
    public DbSet<Image> Images => Set<Image>();
    public DbSet<Category> Categories => Set<Category>();
    public DbSet<Topic> Topics => Set<Topic>();
    public DbSet<TopicImage> TopicImages => Set<TopicImage>();
    public DbSet<Tag> Tags => Set<Tag>();
    public DbSet<Comment> Comments => Set<Comment>();
    public DbSet<CommentImage> CommentImages => Set<CommentImage>();
    public DbSet<ReactionType> ReactionTypes => Set<ReactionType>();
    public DbSet<Reaction> Reactions => Set<Reaction>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // 1. Many-to-Many (Topics <-> Tags) ผ่านตาราง TopicTags
        modelBuilder.Entity<Topic>()
            .HasMany(t => t.Tags)
            .WithMany(tag => tag.Topics)
            .UsingEntity<Dictionary<string, object>>(
                "TopicTags",
                j => j.HasOne<Tag>().WithMany().HasForeignKey("TagId"),
                j => j.HasOne<Topic>().WithMany().HasForeignKey("TopicId")
            );

        // 2. Composite Primary Key ของ TopicImages
        modelBuilder.Entity<TopicImage>()
            .HasKey(ti => new { ti.TopicId, ti.ImageId });

        // 3. Composite Primary Key ของ CommentImages
        modelBuilder.Entity<CommentImage>()
            .HasKey(ci => new { ci.CommentId, ci.ImageId });

        // 4. Self-Referencing (Comment -> Replies)
        modelBuilder.Entity<Comment>()
            .HasMany(c => c.Replies)
            .WithOne()
            .HasForeignKey(c => c.ParentCommentId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}