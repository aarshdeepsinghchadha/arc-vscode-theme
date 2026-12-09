using System.Text.Json;
using Microsoft.EntityFrameworkCore;

namespace Arc.Orders;

[ApiController]
[Route("api/[controller]")]
public sealed class OrderService : IOrderService
{
    private const int MaxRetries = 3;
    private readonly AppDbContext _db;
    private readonly ILogger<OrderService> _logger;

    public OrderService(AppDbContext db, ILogger<OrderService> logger)
    {
        _db = db;
        _logger = logger;
    }

    /// <summary>Returns open orders for a customer.</summary>
    public async Task<IReadOnlyList<OrderDto>> GetOpenAsync(Guid customerId, CancellationToken ct = default)
    {
        var orders = await _db.Orders
            .Where(o => o.CustomerId == customerId && o.Status != OrderStatus.Closed)
            .OrderByDescending(o => o.CreatedAt)
            .Select(o => new OrderDto(o.Id, o.Total, o.Status))
            .ToListAsync(ct);

        _logger.LogInformation("Found {Count} open orders for {Customer}", orders.Count, customerId);
        return orders;
    }

    public decimal ApplyTax(decimal amount, double rate = 0.18) => amount * (decimal)(1 + rate);
}

public record OrderDto(Guid Id, decimal Total, OrderStatus Status);

public enum OrderStatus { Draft, Open, Closed }
