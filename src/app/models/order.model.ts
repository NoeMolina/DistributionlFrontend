export type OrderStatus = 'PENDIENTE' | 'ENTREGADO' | 'CANCELADO';

export interface Order {
  id?: number;
  tiendaId: number;
  tiendaCodigo?: string;
  tiendaNombre?: string;
  fechaDistribucion: string;
  cantidadPiezas: number;
  estatus: OrderStatus;
  createdAt?: string;
  updatedAt?: string;
}