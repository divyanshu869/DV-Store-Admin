
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CustomOrders } from '../custom-orders';
import { FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';
import { OrderDetails } from './order-details/order-details';

export interface Order {
  orderId: number;
  customerName: string;
  date: string;
  amount: number;
  status: string;
}

@Component({
  standalone: true,
  imports: [FormsModule, NgClass, OrderDetails],
  selector: 'app-orders',
  styleUrl: './orders.css',
  templateUrl: './orders.html'
})
export class Orders implements OnInit {

  orders: Order[] = [];

  searchOrderID = '';

  selectedOrder: Order | null = null;

  constructor(
    private ordersService: CustomOrders,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.ordersService.getorders().subscribe({

      next: (data: Order[]) => {

        this.orders = data;

        this.cdr.detectChanges();

        console.log('Orders loaded:', this.orders);

      },

      error: (error: any) => {

        console.error('Error fetching orders:', error);

      }

    });

  }

  get filteredData(): Order[] {

    const search = this.searchOrderID.trim().toLowerCase();

    return this.orders.filter((item: Order) =>
      String(item.orderId).toLowerCase().includes(search)
    );

  }

  openView(order: Order): void {
    this.selectedOrder = order;
  }

  closeOrderDetails(): void {
    this.selectedOrder = null;
  }

}
