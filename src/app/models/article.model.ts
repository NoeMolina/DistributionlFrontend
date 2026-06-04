import type { Order } from './order.model';

export interface Article {
  id?: number;
  sku: string;
  descripcion: string;
  familia: string;
  activo: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface ArticleDetail extends Article {
  pedidosDistribucion: Order[];
}