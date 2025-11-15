using Microsoft.EntityFrameworkCore;
using SalesOrderApp.Domain.Entities;

namespace SalesOrderApp.Infrastructure.Data {
  public class AppDbContext : DbContext {
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) {}

    public DbSet<Client> Clients { get; set; }
    public DbSet<Item> Items { get; set; }
    public DbSet<SalesOrder> SalesOrders { get; set; }
    public DbSet<SalesOrderLine> SalesOrderLines { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder) {
      base.OnModelCreating(modelBuilder);
      // optional: configure precision for decimals
      modelBuilder.Entity<Item>().Property(i=>i.Price).HasColumnType("decimal(18,2)");
      modelBuilder.Entity<SalesOrderLine>().Property(l => l.Price).HasColumnType("decimal(18,4)");
    }
  }
}