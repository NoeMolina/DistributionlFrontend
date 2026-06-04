import { Component } from '@angular/core';

@Component({
  selector: 'app-loading',
  standalone: true,
  template: `
    <div class="flex justify-center py-8">
      <div class="flex items-center gap-3 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-gray-500 shadow-sm">
        <span class="h-3 w-3 animate-spin rounded-full border-2 border-gray-300 border-t-blue-600"></span>
        <span>Cargando...</span>
      </div>
    </div>
  `
})
export class LoadingComponent {}