import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [ButtonComponent],
  template: `
    <div class="w-full max-w-sm rounded-xl border border-gray-200 bg-white p-6 shadow-xl">

      <h3 class="text-lg font-semibold text-gray-900">
        {{ title }}
      </h3>

      <p class="mt-2 text-sm text-gray-600">
        {{ message }}
      </p>

      <div class="mt-6 flex gap-3">
        <app-button variant="secondary" type="button" (click)="cancel.emit()">
          Cancelar
        </app-button>

        <app-button variant="danger" type="button" (click)="confirm.emit()">
          Confirmar
        </app-button>
      </div>

    </div>
  `
})
export class ConfirmDialogComponent {

  @Input() title = '';

  @Input() message = '';

  @Output() confirm = new EventEmitter<void>();

  @Output() cancel = new EventEmitter<void>();
}