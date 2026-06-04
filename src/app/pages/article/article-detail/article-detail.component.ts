import { CommonModule } from '@angular/common';
import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { Article, ArticleDetail } from '../../../models/article.model';
import { Order } from '../../../models/order.model';
import { ArticleService } from '../../../services/article.service';
import { OrderService } from '../../../services/order.service';
import { ButtonComponent } from '../../../shared-ui/button/button.component';
import { CardComponent } from '../../../shared-ui/card/card.component';
import { ConfirmDialogComponent } from '../../../shared-ui/confirm-dialog/confirmDialog.component';
import { LoadingComponent } from '../../../shared-ui/loading/loading.component';
import { ArticleModalComponent } from '../article-modal.component/article-modal.component';
import { HeaderComponent } from '../../../shared-ui/header/header.component';
import { OrderModalComponent } from '../order-modal/order-modal.component';

@Component({
  selector: 'app-article-detail',
  standalone: true,
  imports: [
    CommonModule,
    ButtonComponent,
    CardComponent,
    ConfirmDialogComponent,
    LoadingComponent,
    ArticleModalComponent,
    OrderModalComponent,
    HeaderComponent
  ],
  templateUrl: './article-detail.component.html',
})
export class ArticleDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly articleService = inject(ArticleService);
  private readonly orderService = inject(OrderService);

  article = signal<ArticleDetail | null>(null);
  loading = signal(true);
  errorMessage = signal('');

  showArticleModal = signal(false);
  selectedArticle = signal<Article | null>(null);

  showOrderModal = signal(false);
  selectedOrder = signal<Order | null>(null);

  showConfirmDialog = signal(false);
  OrderToDelete = signal<Order | null>(null);

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const id = Number(params.get('id'));

      if (!Number.isFinite(id) || id <= 0) {
        this.errorMessage.set('Artículo no encontrado');
        this.loading.set(false);
        this.article.set(null);
        return;
      }

      this.loadArticle(id);
    });
  }

  loadArticle(id: number): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.articleService.getById(id).subscribe({
      next: (data) => {
        this.article.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.article.set(null);
        this.errorMessage.set('Error al cargar el artículo');
        this.loading.set(false);
      },
    });
  }

  backToList(): void {
    this.router.navigate(['/articles']);
  }

  openArticleEdit(): void {
    const current = this.article();
    if (!current) {
      return;
    }

    const { pedidosDistribucion, ...article } = current;
    this.selectedArticle.set(article);
    this.showArticleModal.set(true);
  }

  saveArticle(article: Article): void {
    if (!article.id) {
      return;
    }

    this.articleService.update(article.id, article).subscribe({
      next: () => {
        this.showArticleModal.set(false);
        this.loadArticle(article.id!);
      },
      error: () => this.errorMessage.set('Error al guardar el artículo'),
    });
  }

  openOrderCreate(): void {
    this.selectedOrder.set(null);
    this.showOrderModal.set(true);
  }

  openOrderEdit(Order: Order): void {
    this.selectedOrder.set({ ...Order });
    this.showOrderModal.set(true);
  }

  saveOrder(): void {
    const articleId = this.article()?.id;
    if (!articleId) {
      return;
    }

    this.showOrderModal.set(false);
    this.loadArticle(articleId);
  }

  askDeleteOrder(Order: Order): void {
    this.OrderToDelete.set(Order);
    this.showConfirmDialog.set(true);
  }

  confirmDeleteOrder(): void {
    const Order = this.OrderToDelete();
    if (!Order?.id) {
      return;
    }

    this.orderService.delete(Order.id).subscribe({
      next: () => {
        this.showConfirmDialog.set(false);
        this.OrderToDelete.set(null);

        const articleId = this.article()?.id;
        if (articleId) {
          this.loadArticle(articleId);
        }
      },
      error: () => this.errorMessage.set('Error al eliminar el Order'),
    });
  }

  statusBadgeClass(status: Order['estatus']): string {
    switch (status) {
      case 'ENTREGADO':
        return 'bg-green-100 text-green-700';
      case 'CANCELADO':
        return 'bg-red-100 text-red-700';
      case 'PENDIENTE':
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  }

  formatDate(value: string | undefined): string {
    return value ? value.slice(0, 10) : '-';
  }
}