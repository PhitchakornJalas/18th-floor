using Microsoft.EntityFrameworkCore;
using Floor18.Api.Models;

namespace Floor18.Api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<User> Users => Set<User>();
    public DbSet<Category> Categories => Set<Category>();
    public DbSet<Topic> Topics => Set<Topic>();
    public DbSet<Tag> Tags => Set<Tag>();
    public DbSet<Comment> Comments => Set<Comment>();
    public DbSet<Reaction> Reactions => Set<Reaction>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // 1. จับคู่ Many-to-Many (Topics <-> Tags) ให้ใช้ตาราง TopicTags ที่เราสร้างไว้ใน SQL
        modelBuilder.Entity<Topic>()
            .HasMany(t => t.Tags)
            .WithMany(tag => tag.Topics)
            .UsingEntity<Dictionary<string, object>>(
                "TopicTags",
                j => j.HasOne<Tag>().WithMany().HasForeignKey("TagId"),
                j => j.HasOne<Topic>().WithMany().HasForeignKey("TopicId")
            );

        // 2. จับคู่ Self-Referencing (Comment -> Replies)
        modelBuilder.Entity<Comment>()
            .HasMany(c => c.Replies)
            .WithOne()
            .HasForeignKey(c => c.ParentCommentId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}