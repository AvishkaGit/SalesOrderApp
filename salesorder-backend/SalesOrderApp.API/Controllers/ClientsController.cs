[ApiController]
[Route("api/[controller]")]
public class ClientsController : ControllerBase {
  private readonly AppDbContext _ctx;
  public ClientsController(AppDbContext ctx) { _ctx = ctx; }

  [HttpGet]
  public IActionResult Get() => Ok(_ctx.Clients.ToList());

  [HttpGet("{id}")]
  public IActionResult Get(int id) => Ok(_ctx.Clients.Find(id));
}
