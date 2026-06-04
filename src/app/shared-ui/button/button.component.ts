import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-button',
  standalone: true,
  template: `
    <button
      [type]="type"
      [disabled]="disabled || loading"
      [class]="buttonClasses">

      @if (loading) {
        <span class="inline-flex items-center gap-2">
          <span class="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"></span>
          Cargando...
        </span>
      } @else {
        <ng-content />
      }

    </button>
  `
})
export class ButtonComponent {

  @Input() type: 'button' | 'submit' = 'button';

  @Input() disabled = false;

  @Input() loading = false;

  @Input() variant: 'primary' | 'secondary' | 'danger' = 'primary';

  get buttonClasses(): string {
    const base = 'inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50';
    const variants = {
      primary: 'bg-blue-600 text-white hover:bg-blue-700',
      secondary: 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50',
      danger: 'bg-red-500 text-white hover:bg-red-600',
    };

    return `${base} ${variants[this.variant]}`;
  }
}