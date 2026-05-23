import { Component, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-property-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50" (click)="close.emit(false)">
      <div class="bg-white rounded-2xl p-8 w-full max-w-2xl mx-4" (click)="$event.stopPropagation()">
        
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-2xl font-bold text-primary">➕ Ajouter un bien immobilier</h2>
          <button (click)="close.emit(false)" class="text-gray-400 hover:text-gray-600 text-2xl">&times;</button>
        </div>
        
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Titre du bien *</label>
            <input type="text" [(ngModel)]="formData.title" 
                   class="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50"
                   placeholder="Ex: Villa moderne avec piscine">
          </div>
          
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Type de bien *</label>
              <select [(ngModel)]="formData.type" class="w-full px-4 py-2 border border-gray-300 rounded-xl">
                <option value="villa">Villa</option>
                <option value="appartement">Appartement</option>
                <option value="maison">Maison</option>
                <option value="terrain">Terrain</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Ville *</label>
              <input type="text" [(ngModel)]="formData.city" 
                     class="w-full px-4 py-2 border border-gray-300 rounded-xl"
                     placeholder="Ex: Abidjan">
            </div>
          </div>
          
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Surface (m²)</label>
              <input type="number" [(ngModel)]="formData.surface" 
                     class="w-full px-4 py-2 border border-gray-300 rounded-xl"
                     placeholder="Ex: 150">
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Prix (FCFA) *</label>
              <input type="number" [(ngModel)]="formData.price" 
                     class="w-full px-4 py-2 border border-gray-300 rounded-xl"
                     placeholder="Ex: 25000000">
            </div>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Statut *</label>
            <select [(ngModel)]="formData.status" class="w-full px-4 py-2 border border-gray-300 rounded-xl">
              <option value="disponible">Disponible</option>
              <option value="vendu">Vendu</option>
              <option value="loue">Loué</option>
            </select>
          </div>
        </div>
        
        <div class="flex gap-4 mt-8">
          <button (click)="save()" class="flex-1 bg-primary text-white px-6 py-3 rounded-xl hover:bg-primary-dark transition font-semibold">
            💾 Enregistrer
          </button>
          <button (click)="close.emit(false)" class="flex-1 border border-gray-300 text-gray-700 px-6 py-3 rounded-xl hover:bg-gray-50 transition font-semibold">
            ❌ Annuler
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .text-primary { color: #1e3a5f; }
    .bg-primary { background: #1e3a5f; }
    .bg-primary-dark { background: #0f2740; }
  `]
})
export class PropertyFormComponent {
  close = output<boolean>();
  
  formData = {
    title: '',
    type: 'villa',
    city: '',
    surface: 0,
    price: 0,
    status: 'disponible'
  };
  
  save() {
    if (!this.formData.title || !this.formData.city || this.formData.price <= 0) {
      alert('Veuillez remplir tous les champs obligatoires (*)');
      return;
    }
    alert('✅ Bien ajouté avec succès !');
    this.close.emit(true);
  }
}
