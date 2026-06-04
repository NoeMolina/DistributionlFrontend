import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_URL } from '../constants/api.constants';
import { OrderFilters, OrderSearch } from '../models/order-search.model';

@Injectable({ providedIn: 'root' })
export class OrderSearchService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${API_URL}/api/pedidos`;

  search(filters: OrderFilters): Observable<OrderSearch[]> {
    let params = new HttpParams();

    if (filters.sku)          params = params.set('sku', filters.sku);
    if (filters.familia)      params = params.set('familia', filters.familia);
    if (filters.tiendaCodigo) params = params.set('tiendaCodigo', filters.tiendaCodigo);
    if (filters.tiendaNombre) params = params.set('tiendaNombre', filters.tiendaNombre);
    if (filters.estatus)      params = params.set('estatus', filters.estatus);
    if (filters.fechaDesde)   params = params.set('fechaDesde', filters.fechaDesde);
    if (filters.fechaHasta)   params = params.set('fechaHasta', filters.fechaHasta);

    return this.http.get<OrderSearch[]>(this.apiUrl, { params });
  }
}