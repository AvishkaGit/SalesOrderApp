[ApiController]
[Route("api/[controller]")]
public class ItemsController : ControllerBase {
  private readonly AppDbContext _ctx;
  public ItemsController(AppDbContext ctx) { _ctx = ctx; }

  [HttpGet]
  public IActionResult Get() => Ok(_ctx.Items.ToList());
}
