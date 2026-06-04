import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_URL } from '../constants/api.constants';
import { Order } from '../models/order.model';

export interface OrderPayload {
  tiendaId: number;
  fechaDistribucion: string;
  cantidadPiezas: number;
  estatus: Order['estatus'];
}

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${API_URL}/api`;

  create(articuloId: number, order: OrderPayload): Observable<Order> {
    return this.http.post<Order>(`${this.apiUrl}/articulos/${articuloId}/Orders`, order);
  }

  update(id: number, order: OrderPayload): Observable<Order> {
    return this.http.put<Order>(`${this.apiUrl}/Orders/${id}`, order);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/Orders/${id}`);
  }
}