from dataclasses import dataclass
from datetime import date, timedelta
import re

TAX_RATE = 0.18
PATTERN = re.compile(r"^ORD-(\d{4})-[A-Z]{3}$")


@dataclass(frozen=True)
class Order:
    id: str
    total: float
    created: date


def forecast(orders: list[Order], days: int = 30) -> dict[str, float]:
    """Project revenue for the next `days` days from a simple daily average."""
    if not orders:
        return {"daily": 0.0, "projected": 0.0}

    recent = [o for o in orders if o.created >= date.today() - timedelta(days=days)]
    daily = sum(o.total for o in recent) / max(len(recent), 1)
    return {"daily": round(daily, 2), "projected": round(daily * days * (1 + TAX_RATE), 2)}


if __name__ == "__main__":
    print(f"Valid id: {bool(PATTERN.match('ORD-2026-ARC'))}")
