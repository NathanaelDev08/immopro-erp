import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PropertyService, Property } from '../../core/services/property.service';
import { PropertyFormComponent } from '../../property-form/property-form.component';
import { PropertyDetailComponent } from '../../property-detail/property-detail.component';

@Component({
  selector: 'app-biens',
  standalone: true,
  imports: [CommonModule, FormsModule, PropertyFormComponent, PropertyDetailComponent],
  template: `
    <div class="p-6">
      <div class="flex justify-between items-center mb-6">
        <div>
          <h1 class="text-3xl font-bold text-primary">🏠 Biens Immobiliers</h1>
          <p class="text-gray-500">Gérez votre parc immobilier</p>
        </div>
        <button (click)="showForm = true" class="bg-primary text-white px-5 py-2.5 rounded-xl hover:bg-primary-dark">
          ➕ Nouveau bien
        </button>
      </div>
      
      <!-- Recherche -->
      <div class="bg-white rounded-2xl p-5 shadow-sm mb-6">
        <div class="flex flex-wrap gap-3">
          <input type="text" [(ngModel)]="searchTerm" placeholder="🔍 Rechercher un bien..." 
                 class="flex-1 px-4 py-2 border rounded-xl">
          <button (click)="search()" class="bg-primary text-white px-6 py-2 rounded-xl">Rechercher</button>
          <button (click)="resetSearch()" class="border px-6 py-2 rounded-xl">Réinitialiser</button>
        </div>
      </div>
      
      <!-- Liste -->
      <div class="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-gray-50 border-b">
              <tr class="text-left text-gray-600 text-sm">
                <th class="px-6 py-4">Bien</th>
                <th class="px-6 py-4">Localisation</th>
                <th class="px-6 py-4">Surface</th>
                <th class="px-6 py-4">Prix</th>
                <th class="px-6 py-4">Statut</th>
                <th class="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              @for (property of filteredProperties(); track property.id) {
                <tr class="border-b hover:bg-gray-50">
                  <td class="px-6 py-4 font-medium">{{ property.title }}</td>
                  <td class="px-6 py-4">{{ property.city }} - {{ property.district }}</td>
                  <td class="px-6 py-4">{{ property.surface }} m²</td>
                  <td class="px-6 py-4 font-bold text-primary">{{ property.price | number:'1.0-0' }} FCFA</td>
                  <td class="px-6 py-4">
                    <span class="px-2 py-1 rounded-full text-xs"
                          [class.bg-green-100]="property.status === 'disponible'"
                          [class.bg-blue-100]="property.status === 'mandat'"
                          [class.bg-red-100]="property.status === 'vendu'"
                          [class.text-green-700]="property.status === 'disponible'"
                          [class.text-blue-700]="property.status === 'mandat'"
                          [class.text-red-700]="property.status === 'vendu'">
                      {{ getStatusLabel(property.status) }}
                    </span>
                  </td>
                  <td class="px-6 py-4">
                    <button (click)="openDetail(property.id)" class="text-blue-600 hover:text-blue-800">
                      📝 Modifier
                    </button>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
    
    <!-- Modals -->
    @if (showForm) {
      <app-property-form (close)="showForm = false; refresh()"></app-property-form>
    }
    @if (selectedPropertyId) {
      <app-property-detail [propertyId]="selectedPropertyId" (close)="selectedPropertyId = null" (saved)="refresh()"></app-property-detail>
    }
  `
})
export class BiensComponent {
  private propertyService = inject(PropertyService);
  properties = this.propertyService.properties;
  filteredProperties = signal<Property[]>([]);
  searchTerm = '';
  showForm = false;
  selectedPropertyId: string | null = null;
  
  constructor() {
    this.refresh();
  }
  
  refresh() {
    this.filteredProperties.set(this.properties());
  }
  
  search() {
    if (!this.searchTerm.trim()) {
      this.filteredProperties.set(this.properties());
    } else {
      const results = this.propertyService.searchProperties({ searchTerm: this.searchTerm });
      this.filteredProperties.set(results);
    }
  }
  
  resetSearch() {
    this.searchTerm = '';
    this.filteredProperties.set(this.properties());
  }
  
  openDetail(id: string) {
    this.selectedPropertyId = id;
  }
  
  getStatusLabel(status: string): string {
    const labels: Record<string, string> = {
      'disponible': 'Disponible',
      'mandat': 'En mandat',
      'vendu': 'Vendu',
      'loue': 'Loué'
    };
    return labels[status] || status;
  }
}
