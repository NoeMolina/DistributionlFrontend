import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CardComponent } from '../../shared-ui/card/card.component';
import { ButtonComponent } from '../../shared-ui/button/button.component';
import { LoadingComponent } from '../../shared-ui/loading/loading.component';
import { HeaderComponent } from '../../shared-ui/header/header.component';
import { OrderSearchService } from '../../services/order-search.service';
import { OrderSearch, OrderFilters } from '../../models/order-search.model';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, FormsModule, CardComponent, ButtonComponent, LoadingComponent, HeaderComponent],
  templateUrl: './orders.component.html',
})
export class OrdersComponent implements OnInit {
  private readonly orderSearchService = inject(OrderSearchService);
  private readonly router = inject(Router);

  orders = signal<OrderSearch[]>([]);
  loading = signal(false);
  errorMessage = signal('');

  filters: OrderFilters = {
    sku: '',
    familia: '',
    tiendaCodigo: '',
    estatus: '',
    fechaDesde: '',
    fechaHasta: '',
  };

  ngOnInit(): void {
    this.search();
  }

  search(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    const activeFilters: OrderFilters = Object.fromEntries(
      Object.entries(this.filters).filter(([_, v]) => v !== '')
    );

    this.orderSearchService.search(activeFilters).subscribe({
      next: (data) => {
        this.orders.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('Error loading orders');
        this.loading.set(false);
      },
    });
  }

  clearFilters(): void {
    this.filters = { sku: '', familia: '', tiendaCodigo: '', estatus: '', fechaDesde: '', fechaHasta: '' };
    this.search();
  }

  goToArticle(articuloId: number): void {
    this.router.navigate(['/articles', articuloId]);
  }

  statusBadgeClass(estatus: string): string {
    switch (estatus) {
      case 'ENTREGADO': return 'bg-green-100 text-green-700';
      case 'CANCELADO': return 'bg-red-100 text-red-700';
      case 'PENDIENTE':
      default:          return 'bg-yellow-100 text-yellow-800';
    }
  }

  formatDate(value: string): string {
    return value ? value.slice(0, 10) : '-';
  }
}