import { Component, input, output, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PropertyService, Property } from '../core/services/property.service';

@Component({
  selector: 'app-property-detail',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50" (click)="close.emit()">
      <div class="bg-white rounded-2xl p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto" (click)="$event.stopPropagation()">
        
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-2xl font-bold text-primary">✏️ Modifier le bien</h2>
          <button (click)="close.emit()" class="text-gray-400 hover:text-gray-600 text-2xl">&times;</button>
        </div>
        
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Titre *</label>
            <input type="text" [(ngModel)]="formData.title" class="w-full px-4 py-2 border rounded-xl">
          </div>
          
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Type</label>
              <select [(ngModel)]="formData.type" class="w-full px-4 py-2 border rounded-xl">
                <option value="villa">Villa</option>
                <option value="appartement">Appartement</option>
                <option value="maison">Maison</option>
                <option value="terrain">Terrain</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Ville</label>
              <input type="text" [(ngModel)]="formData.city" class="w-full px-4 py-2 border rounded-xl">
            </div>
          </div>
          
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Quartier</label>
              <input type="text" [(ngModel)]="formData.district" class="w-full px-4 py-2 border rounded-xl">
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Surface (m²)</label>
              <input type="number" [(ngModel)]="formData.surface" class="w-full px-4 py-2 border rounded-xl">
            </div>
          </div>
          
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Prix (FCFA)</label>
              <input type="number" [(ngModel)]="formData.price" class="w-full px-4 py-2 border rounded-xl">
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Statut</label>
              <select [(ngModel)]="formData.status" class="w-full px-4 py-2 border rounded-xl">
                <option value="disponible">Disponible</option>
                <option value="mandat">En mandat</option>
                <option value="vendu">Vendu</option>
                <option value="loue">Loué</option>
              </select>
            </div>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea [(ngModel)]="formData.description" rows="4" class="w-full px-4 py-2 border rounded-xl"></textarea>
          </div>
        </div>
        
        <div class="flex gap-3 mt-6">
          <button (click)="save()" class="flex-1 bg-green-600 text-white py-3 rounded-xl hover:bg-green-700">
            💾 Enregistrer
          </button>
          <button (click)="deleteProperty()" class="flex-1 bg-red-600 text-white py-3 rounded-xl hover:bg-red-700">
            🗑️ Supprimer
          </button>
          <button (click)="close.emit()" class="flex-1 bg-gray-500 text-white py-3 rounded-xl hover:bg-gray-600">
            Fermer
          </button>
        </div>
      </div>
    </div>
  `
})
export class PropertyDetailComponent implements OnInit {
  propertyId = input<string>('');
  close = output();
  saved = output();
  
  private propertyService = inject(PropertyService);
  
  formData: any = {
    title: '',
    type: 'villa',
    city: '',
    district: '',
    surface: 0,
    price: 0,
    status: 'disponible',
    description: ''
  };
  
  ngOnInit() {
    const property = this.propertyService.getPropertyById(this.propertyId());
    if (property) {
      this.formData = { ...property };
    }
  }
  
  save() {
    if (!this.formData.title || !this.formData.city) {
      alert('Veuillez remplir le titre et la ville');
      return;
    }
    this.propertyService.updateProperty(this.propertyId(), this.formData);
    alert('✅ Bien modifié avec succès !');
    this.saved.emit();
    this.close.emit();
  }
  
  deleteProperty() {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce bien ?')) {
      this.propertyService.deleteProperty(this.propertyId());
      alert('🗑️ Bien supprimé');
      this.saved.emit();
      this.close.emit();
    }
  }
}
