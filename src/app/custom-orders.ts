
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin, map, switchMap } from 'rxjs';

interface Order {
  orderId: number;
  customerName: string;
  date: string;
  amount: number;
  status: string;
}

@Injectable({
  providedIn: 'root'
})
export class CustomOrders {

  private apiUrl = 'https://dummyjson.com/carts?limit=30';

  constructor(private http: HttpClient) {}

  getorders(): Observable<Order[]> {

    return this.http.get<any>(this.apiUrl).pipe(

      switchMap((response: any) => {

        const requests: Observable<Order>[] = response.carts.map(
          (cart: any): Observable<Order> => {

            return this.http
              .get<any>(`https://dummyjson.com/users/${cart.userId}`)
              .pipe(
                map((user: any): Order => ({
                  orderId: cart.id,
                  customerName: `${user.firstName} ${user.lastName}`,
                  date: new Date().toLocaleDateString('en-IN'),
                  amount: cart.discountedTotal,
                  status: cart.id % 2 === 0
                    ? 'Delivered'
                    : 'Pending'
                }))
              );

          }
        );

        return forkJoin(requests);
      })

    );
  }
}
