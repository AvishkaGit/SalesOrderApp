namespace SalesOrderApp.Domain.Entities
{
    public class SalesOrder
    {
        public int Id { get; set; }
        public DateTime OrderDate { get; set; }
        public int ClientId { get; set; }
        public Client Client { get; set; }

        public List<SalesOrderLine> Lines { get; set; } = new();
    } // <-- Make sure this closing brace exists
}
