public static class DbSeed {
  public static void Seed(AppDbContext ctx) {
    if (!ctx.Clients.Any()) {
      ctx.Clients.AddRange(new [] {
        new Client { Name="ACME Ltd", Address1="No 1 Road", Suburb="Colombo", State="Western", PostCode="00100" },
        new Client { Name="Beta Traders", Address1="Main St", Suburb="Kandy", State="Central", PostCode="20000" }
      });
    }
    if (!ctx.Items.Any()) {
      ctx.Items.AddRange(new [] {
        new Item { ItemCode="ITM001", Description="Widget A", Price=100 },
        new Item { ItemCode="ITM002", Description="Widget B", Price=250 }
      });
    }
    ctx.SaveChanges();
  }
}
