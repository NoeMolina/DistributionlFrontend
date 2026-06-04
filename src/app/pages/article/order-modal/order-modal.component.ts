import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Order, OrderStatus } from '../../../models/order.model';
import { OrderPayload, OrderService } from '../../../services/order.service';
import { ButtonComponent } from '../../../shared-ui/button/button.component';

interface OrderFormState {
  tiendaId: number | null;
  fechaDistribucion: string;
  cantidadPiezas: number | null;
  estatus: OrderStatus;
}

@Component({
  selector: 'app-order-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonComponent],
  templateUrl: './order-modal.component.html',
})
export class OrderModalComponent implements OnChanges {
  private readonly orderService = inject(OrderService);

  @Input() order: Order | null = null;
  @Input() articuloId = 0;

  @Output() save = new EventEmitter<Order>();
  @Output() close = new EventEmitter<void>();

  loading = signal(false);
  errorMessage = signal('');

  form: OrderFormState = this.createEmptyForm();

  readonly statusOptions: Array<{ value: OrderStatus; label: string }> = [
    { value: 'PENDIENTE', label: 'Pendiente' },
    { value: 'ENTREGADO', label: 'Entregado' },
    { value: 'CANCELADO', label: 'Cancelado' },
  ];

  get isEdit(): boolean {
    return !!this.order?.id;
  }

  get title(): string {
    return this.isEdit ? 'Editar orden' : 'Nuevo pedido';
  }

  ngOnChanges(): void {
    this.form = this.order
      ? {
          tiendaId: this.order.tiendaId,
          fechaDistribucion: this.normalizeDate(this.order.fechaDistribucion),
          cantidadPiezas: this.order.cantidadPiezas,
          estatus: this.order.estatus,
        }
      : this.createEmptyForm();
  }

  onSubmit(): void {
    if (this.loading()) return;

    if (!this.form.tiendaId || !this.form.cantidadPiezas || !this.form.fechaDistribucion || this.form.cantidadPiezas < 1) {
      this.errorMessage.set('Please fill in all required fields');
      return;
    }

    const payload: OrderPayload = {
      tiendaId: this.form.tiendaId,
      fechaDistribucion: this.form.fechaDistribucion,
      cantidadPiezas: this.form.cantidadPiezas,
      estatus: this.form.estatus,
    };

    this.loading.set(true);
    this.errorMessage.set('');

    const request = this.isEdit && this.order?.id
      ? this.orderService.update(this.order.id, payload)
      : this.orderService.create(this.articuloId, payload);

    request.subscribe({
      next: (saved) => {
        this.loading.set(false);
        this.save.emit(saved);
      },
      error: () => {
        this.loading.set(false);
        this.errorMessage.set('Error saving order');
      },
    });
  }

  private createEmptyForm(): OrderFormState {
    return {
      tiendaId: null,
      fechaDistribucion: '',
      cantidadPiezas: null,
      estatus: 'PENDIENTE',
    };
  }

  private normalizeDate(value: string): string {
    return value ? value.slice(0, 10) : '';
  }
}