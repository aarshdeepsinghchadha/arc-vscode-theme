-- Monthly revenue per customer, open orders only
SELECT
    c.Id,
    c.Name,
    COUNT(o.Id)            AS OrderCount,
    SUM(o.Total) * 1.18    AS TotalWithTax,
    MAX(o.CreatedAt)       AS LastOrder
FROM Customers AS c
INNER JOIN Orders AS o ON o.CustomerId = c.Id
WHERE o.Status = 'Open'
  AND o.CreatedAt >= DATEADD(MONTH, -1, GETDATE())
GROUP BY c.Id, c.Name
HAVING COUNT(o.Id) > 2
ORDER BY TotalWithTax DESC;
