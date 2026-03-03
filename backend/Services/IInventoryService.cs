
using InventoryApp.Models;

namespace InventoryApp.Services;

public interface IInventoryService
{
    List<Inventory> GetAll();
    Inventory Add(Inventory inventory);
}
