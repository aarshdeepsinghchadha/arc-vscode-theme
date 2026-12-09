import { Component, Input, OnInit, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Order {
  id: string;
  total: number;
  status: 'draft' | 'open' | 'closed';
}

@Component({
  selector: 'arc-order-list',
  standalone: true,
  templateUrl: './order-list.component.html',
  styleUrls: ['./order-list.component.scss'],
})
export class OrderListComponent implements OnInit {
  @Input({ required: true }) customerId!: string;

  private readonly http = inject(HttpClient);
  readonly orders = signal<Order[]>([]);
  readonly loading = signal(true);

  ngOnInit(): void {
    this.load().subscribe((orders) => {
      this.orders.set(orders);
      this.loading.set(false);
    });
  }

  private load(): Observable<Order[]> {
    const url = `/api/orders/${this.customerId}?limit=${50}`;
    return this.http.get<Order[]>(url).pipe(
      map((list) => list.filter((o) => o.status !== 'closed')),
    );
  }

  totalOf(list: Order[]): number {
    return list.reduce((sum, o) => sum + o.total, 0) * 1.18;
  }
}
