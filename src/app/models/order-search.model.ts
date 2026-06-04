export interface OrderSearch {
  articuloId: number;
  sku: string;
  articuloDescripcion: string;
  familia: string;
  tiendaId: number;
  tiendaCodigo: string;
  tiendaNombre: string;
  pedidoId: number;
  fechaDistribucion: string;
  cantidadPiezas: number;
  estatus: string;
  pedidoFechaCreacion: string;
}

export interface OrderFilters {
  sku?: string;
  familia?: string;
  tiendaCodigo?: string;
  tiendaNombre?: string;
  estatus?: string;
  fechaDesde?: string;
  fechaHasta?: string;
}