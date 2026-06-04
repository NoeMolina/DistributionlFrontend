import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header
      class="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4 shadow-sm"
    >
      <nav class="flex items-center gap-6">
        <span class="text-lg font-bold text-gray-800">Distribución</span>
        <a
          routerLink="/articles"
          routerLinkActive="text-blue-600 font-semibold"
          class="text-sm text-gray-500 hover:text-gray-800"
          >Artículos</a
        >
        <a
          routerLink="/pedidos"
          routerLinkActive="text-blue-600 font-semibold"
          class="text-sm text-gray-500 hover:text-gray-800"
          >Pedidos</a
        >
      </nav>
      <div class="flex items-center gap-4">
        <span class="text-sm text-gray-500">{{ username }}</span>
        <button
          type="button"
          class="rounded border border-red-200 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50"
          (click)="logout()"
        >
          Cerrar sesión
        </button>
      </div>
    </header>
  `,
})
export class HeaderComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  username = localStorage.getItem('username') ?? 'Usuario';

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
