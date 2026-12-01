
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ProductData {
  id: number;
  title: string;
  category: string;
  price: number;
  stock: number;
  thumbnail?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private apiUrl = 'https://dummyjson.com/products?limit=30';

  constructor(private http: HttpClient) {}

  getProducts(): Observable<{ products: ProductData[] }> {
    return this.http.get<{ products: ProductData[] }>(this.apiUrl);
  }
}
