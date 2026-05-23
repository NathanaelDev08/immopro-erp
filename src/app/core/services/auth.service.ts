import { Injectable, signal } from '@angular/core';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'admin' | 'agent' | 'comptable';
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUserSignal = signal<User | null>(null);
  currentUser = this.currentUserSignal.asReadonly();
  
  constructor() {
    // Vérifier si un utilisateur est stocké dans localStorage
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      this.currentUserSignal.set(JSON.parse(savedUser));
    }
  }
  
  login(email: string, password: string): boolean {
    // Simulation de connexion (à remplacer par Firebase plus tard)
    if (email === 'admin@immopro.com' && password === 'admin123') {
      const user: User = {
        id: '1',
        email: 'admin@immopro.com',
        firstName: 'William',
        lastName: 'Admin',
        role: 'admin'
      };
      this.currentUserSignal.set(user);
      localStorage.setItem('currentUser', JSON.stringify(user));
      return true;
    }
    return false;
  }
  
  logout(): void {
    this.currentUserSignal.set(null);
    localStorage.removeItem('currentUser');
  }
  
  isAuthenticated(): boolean {
    return this.currentUserSignal() !== null;
  }
}
