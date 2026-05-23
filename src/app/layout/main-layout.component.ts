import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterOutlet, Router } from '@angular/router';
import { AuthService } from '../core/services/auth.service';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterOutlet],
  template: `
    <div class="flex h-screen bg-gray-100">
      
      <!-- SIDEBAR -->
      <aside class="w-72 bg-primary text-white flex flex-col shadow-xl">
        <div class="p-6 border-b border-white/20">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center text-2xl">🏠</div>
            <div>
              <h1 class="font-bold text-xl">ImmoPro ERP</h1>
              <p class="text-xs text-white/70">Gestion Immobilière</p>
            </div>
          </div>
        </div>
        
        <nav class="flex-1 p-4 space-y-2">
          @for (item of menuItems; track item.path) {
            <a [routerLink]="item.path" 
               routerLinkActive="bg-secondary/30 border-l-4 border-secondary"
               class="flex items-center gap-3 px-4 py-3 rounded-xl text-white/80 hover:bg-white/10 hover:text-white transition">
              <span class="text-xl">{{ item.icon }}</span>
              <span class="font-medium">{{ item.label }}</span>
            </a>
          }
        </nav>
        
        <div class="p-4 border-t border-white/20">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-secondary rounded-full flex items-center justify-center font-bold">
              {{ currentUser()?.firstName?.charAt(0) }}{{ currentUser()?.lastName?.charAt(0) }}
            </div>
            <div class="flex-1">
              <p class="font-semibold text-sm">{{ currentUser()?.firstName }} {{ currentUser()?.lastName }}</p>
              <p class="text-xs text-white/60">{{ currentUser()?.role }}</p>
            </div>
            <button (click)="logout()" class="text-white/60 hover:text-white">🚪</button>
          </div>
        </div>
      </aside>
      
      <main class="flex-1 overflow-auto">
        <router-outlet></router-outlet>
      </main>
      
    </div>
  `
})
export class MainLayoutComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  
  currentUser = this.authService.currentUser;
  
  menuItems = [
    { path: '/dashboard', icon: '📊', label: 'Dashboard' },
    { path: '/biens', icon: '🏠', label: 'Biens Immobiliers' },
    { path: '/carte', icon: '🗺️', label: 'Carte des biens' },
    { path: '/contacts', icon: '👥', label: 'Contacts' },
    { path: '/visites', icon: '📅', label: 'Visites' },
    { path: '/mandats', icon: '📋', label: 'Mandats' },
    { path: '/locations', icon: '🔑', label: 'Locations' },
    { path: '/quittances', icon: '📄', label: 'Quittances' },
    { path: '/comptabilite', icon: '💰', label: 'Comptabilité' },
    { path: '/parametres', icon: '⚙️', label: 'Paramètres' }
  ];
  
  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
