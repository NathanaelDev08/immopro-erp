import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center">
      <div class="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div class="text-center mb-8">
          <div class="w-20 h-20 bg-secondary rounded-2xl flex items-center justify-center text-4xl mx-auto mb-4">
            🏠
          </div>
          <h1 class="text-2xl font-bold text-primary">ImmoPro ERP</h1>
          <p class="text-gray-500">Système de Gestion Immobilière</p>
        </div>
        
        <form (ngSubmit)="onSubmit()">
          <div class="mb-4">
            <label class="block text-gray-700 mb-2">Email</label>
            <input type="email" [(ngModel)]="email" name="email" 
                   class="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50"
                   placeholder="admin@immopro.com">
          </div>
          
          <div class="mb-6">
            <label class="block text-gray-700 mb-2">Mot de passe</label>
            <input type="password" [(ngModel)]="password" name="password" 
                   class="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50"
                   placeholder="••••••">
          </div>
          
          <button type="submit" 
                  class="w-full bg-primary text-white py-3 rounded-xl hover:bg-primary-dark transition font-semibold">
            Se connecter
          </button>
          
          <div class="mt-4 text-center text-sm text-gray-500">
            <p>Demo: admin@immopro.com / admin123</p>
          </div>
          
          @if (errorMessage) {
            <div class="mt-4 p-3 bg-red-100 text-red-700 rounded-xl text-sm">
              {{ errorMessage }}
            </div>
          }
        </form>
      </div>
    </div>
  `
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  
  email = '';
  password = '';
  errorMessage = '';
  
  onSubmit() {
    if (this.authService.login(this.email, this.password)) {
      this.router.navigate(['/dashboard']);
    } else {
      this.errorMessage = 'Email ou mot de passe incorrect';
    }
  }
}
