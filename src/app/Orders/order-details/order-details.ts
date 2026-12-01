
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgClass } from '@angular/common';
import { Order } from '../orders';

@Component({
  standalone: true,
  selector: 'app-order-details',
  imports: [NgClass],
  templateUrl: './order-details.html',
  styleUrl: './order-details.css'
})
export class OrderDetails {

  @Input() order: Order | null = null;

  @Output() close = new EventEmitter<void>();

  closePopup(): void {
    this.close.emit();
  }

}
