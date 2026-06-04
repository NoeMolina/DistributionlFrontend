import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Article } from '../../../models/article.model';
import { ButtonComponent } from '../../../shared-ui/button/button.component';

@Component({
  selector: 'app-article-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonComponent],
  templateUrl: './article-modal.component.html',
})
export class ArticleModalComponent implements OnChanges {
  @Input() article: Article | null = null;
  @Output() save = new EventEmitter<Article>();
  @Output() close = new EventEmitter<void>();

  form: Article = {
    sku: '',
    descripcion: '',
    familia: '',
    activo: true,
  };

  get isEdit(): boolean {
    return !!this.article?.id;
  }

  ngOnChanges(): void {
    this.form = this.article
      ? { ...this.article }
      : {
          sku: '',
          descripcion: '',
          familia: '',
          activo: true,
        };
  }

  onSubmit(): void {
    this.save.emit(this.form);
  }
}