import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ArticleService } from '../../services/article.service';
import { Article } from '../../models/article.model';
import { CardComponent } from '../../shared-ui/card/card.component';
import { ButtonComponent } from '../../shared-ui/button/button.component';
import { LoadingComponent } from '../../shared-ui/loading/loading.component';
import { ConfirmDialogComponent } from '../../shared-ui/confirm-dialog/confirmDialog.component';
import { ArticleModalComponent } from './article-modal.component/article-modal.component';
import { HeaderComponent } from '../../shared-ui/header/header.component';

@Component({
  selector: 'app-articles',
  standalone: true,
  imports: [CommonModule, FormsModule, CardComponent, ButtonComponent, LoadingComponent, ConfirmDialogComponent, ArticleModalComponent, HeaderComponent],
  templateUrl: './articles.component.html',
})
export class ArticlesComponent implements OnInit {
  private readonly articleService = inject(ArticleService);
  private readonly router = inject(Router);

  articles = signal<Article[]>([]);
  loading = signal(false);
  errorMessage = signal('');
  searchQuery = signal('');

  // Modal
  showModal = signal(false);
  selectedArticle = signal<Article | null>(null);

  // Confirm delete
  showConfirm = signal(false);
  articleToDelete = signal<Article | null>(null);

  filteredArticles = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();
    if (!query) return this.articles();
    return this.articles().filter(
      (a) =>
        a.sku.toLowerCase().includes(query) ||
        a.descripcion.toLowerCase().includes(query) ||
        a.familia.toLowerCase().includes(query)
    );
  });

  ngOnInit(): void {
    this.loadArticles();
  }

  loadArticles(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.articleService.getAll().subscribe({
      next: (data) => {
        this.articles.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('Error al cargar artículos');
        this.loading.set(false);
      },
    });
  }

  openCreate(): void {
    this.selectedArticle.set(null);
    this.showModal.set(true);
  }

  openEdit(article: Article): void {
    this.selectedArticle.set({ ...article });
    this.showModal.set(true);
  }

  openDetail(article: Article): void {
    if (!article.id) {
      return;
    }

    this.router.navigate(['/articles', article.id]);
  }

  openDelete(article: Article): void {
    this.articleToDelete.set(article);
    this.showConfirm.set(true);
  }

  onSave(article: Article): void {
    const request = article.id
      ? this.articleService.update(article.id, article)
      : this.articleService.create(article);

    request.subscribe({
      next: () => {
        this.showModal.set(false);
        this.loadArticles();
      },
      error: () => this.errorMessage.set('Error al guardar el artículo'),
    });
  }

  onDelete(): void {
    const article = this.articleToDelete();
    if (!article?.id) return;

    this.articleService.delete(article.id).subscribe({
      next: () => {
        this.showConfirm.set(false);
        this.loadArticles();
      },
      error: () => this.errorMessage.set('Error al eliminar el artículo'),
    });
  }
}