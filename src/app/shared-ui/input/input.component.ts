import { Component, Input } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div class="flex flex-col gap-1">
      <label>{{ label }}</label>

      <input
        [type]="type"
        [placeholder]="placeholder"
        class="rounded border px-3 py-2">

      @if (error) {
        <small class="text-red-600">
          {{ error }}
        </small>
      }
    </div>
  `
})
export class InputComponent {

  @Input() label = '';

  @Input() placeholder = '';

  @Input() type = 'text';

  @Input() error = '';
}