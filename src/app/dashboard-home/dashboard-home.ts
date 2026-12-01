
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';

import { Users } from '../users';
import { Orders } from '../orders';

@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  imports: [DecimalPipe, FormsModule],
  templateUrl: './dashboard-home.html',
  styleUrl: './dashboard-home.css'
})
export class DashboardHome implements OnInit {

  users: any[] = [];
  orders: any[] = [];
  tableData: any[] = [];
  totalRevenue = 0;

  searchOrderId = '';
  currentpage = 1;
  pageSize = 10;

  constructor(
    private userService: Users,
    private orderService: Orders,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    console.log('DashboardHome loaded');

    forkJoin({
      users: this.userService.getUsers(),
      orders: this.orderService.getOrders()
    }).subscribe({
      next: ({ users, orders }: any) => {

        console.log('Users API response:', users);
        console.log('Orders API response:', orders);

        this.users = users.users ?? [];
        this.orders = orders.carts ?? [];

        this.calculateTotalRevenue();
        this.prepareTableData();

        // API data update hone ke baad Angular UI refresh
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Dashboard API error:', error);
      }
    });
  }

  prepareTableData(): void {
    console.log('Orders count:', this.orders.length);
    console.log('Users count:', this.users.length);

    this.tableData = this.orders.map((order: any) => {
      const user = this.users.find(
        (item: any) => item.id === order.userId
      );

      return {
        id: order.id,
        customer: user
          ? `${user.firstName} ${user.lastName}`
          : 'Unknown Customer',
        email: user?.email ?? 'N/A',
        orderId: `ORD${String(order.id).padStart(3, '0')}`,
        product: (order.products ?? [])
          .map((product: any) => product.title)
          .join(', '),
        amount: order.total ?? 0,
        status: '—',
        date: '—'
      };
    });

    console.log('Final table data:', this.tableData);

    if (
      this.totalPages > 0 &&
      this.currentpage > this.totalPages
    ) {
      this.currentpage = this.totalPages;
    }
  }

  calculateTotalRevenue(): void {
    this.totalRevenue = this.orders.reduce(
      (sum: number, order: any) =>
        sum + (order.total ?? 0),
      0
    );
  }

  get totalProducts(): number {
    return this.orders.reduce(
      (sum: number, order: any) =>
        sum + (order.products?.length ?? 0),
      0
    );
  }

  get filteredData(): any[] {
    const search = this.searchOrderId.trim().toLowerCase();

    return this.tableData.filter((item: any) =>
      String(item.orderId).toLowerCase().includes(search)
    );
  }

  get peginatedData(): any[] {
    const startIndex = (this.currentpage - 1) * this.pageSize;

    return this.filteredData.slice(
      startIndex,
      startIndex + this.pageSize
    );
  }

  get startIndex(): number {
    return this.filteredData.length > 0
      ? (this.currentpage - 1) * this.pageSize
      : 0;
  }

  get endIndex(): number {
    return Math.min(
      this.currentpage * this.pageSize,
      this.filteredData.length
    );
  }

  get totalPages(): number {
    return Math.ceil(
      this.filteredData.length / this.pageSize
    );
  }

  previousPage(): void {
    if (this.currentpage > 1) {
      this.currentpage--;
    }
  }

  nextPage(): void {
    if (this.currentpage < this.totalPages) {
      this.currentpage++;
    }
  }

  onSearchChange(): void {
    this.currentpage = 1;
  }
}
