[ApiController]
[Route("api/[controller]")]
public class SalesOrdersController : ControllerBase {
  private readonly AppDbContext _ctx;
  public SalesOrdersController(AppDbContext ctx) { _ctx = ctx; }

  [HttpGet]
  public IActionResult GetAll() => Ok(_ctx.SalesOrders.Include(s=>s.Lines).ThenInclude(l=>l.Item).ToList());

  [HttpGet("{id}")]
  public IActionResult Get(int id) => Ok(_ctx.SalesOrders.Include(s=>s.Lines).ThenInclude(l=>l.Item).FirstOrDefault(s=>s.SalesOrderId==id));

  [HttpPost]
  public IActionResult Create([FromBody] SalesOrder dto) {
    // NOTE: In real app use DTO models and server-side calc & validation
    foreach(var line in dto.Lines) {
      line.ExclAmount = line.Quantity * line.Price;
      line.TaxAmount = line.ExclAmount * line.TaxRate / 100;
      line.InclAmount = line.ExclAmount + line.TaxAmount;
    }
    dto.TotalExcl = dto.Lines.Sum(l=>l.ExclAmount);
    dto.TotalTax = dto.Lines.Sum(l=>l.TaxAmount);
    dto.TotalIncl = dto.Lines.Sum(l=>l.InclAmount);

    _ctx.SalesOrders.Add(dto);
    _ctx.SaveChanges();
    return CreatedAtAction(nameof(Get), new { id = dto.SalesOrderId }, dto);
  }
}
