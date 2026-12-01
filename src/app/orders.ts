
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class Orders {

  private apiUrl = 'https://dummyjson.com/carts?limit=0';

  constructor(private http: HttpClient) {}

  getOrders() {
    return this.http.get(this.apiUrl);
  }
}
