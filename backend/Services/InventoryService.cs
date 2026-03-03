
using InventoryApp.Data;
using InventoryApp.Models;

namespace InventoryApp.Services;

public class InventoryService : IInventoryService
{
    private readonly AppDbContext _context;

    public InventoryService(AppDbContext context)
    {
        _context = context;
    }

    public List<Inventory> GetAll()
    {
        return _context.Inventories.ToList();
    }

    public Inventory Add(Inventory inventory)
    {
        _context.Inventories.Add(inventory);
        _context.SaveChanges();
        return inventory;
    }
}
