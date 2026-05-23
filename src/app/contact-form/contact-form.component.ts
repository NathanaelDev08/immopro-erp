import { Component, output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContactService } from '../core/services/contact.service';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50" (click)="close.emit()">
      <div class="bg-white rounded-2xl p-6 w-full max-w-2xl mx-4" (click)="$event.stopPropagation()">
        
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-2xl font-bold text-primary">➕ Nouveau contact</h2>
          <button (click)="close.emit()" class="text-gray-400 hover:text-gray-600 text-2xl">&times;</button>
        </div>
        
        <div class="space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Prénom *</label>
              <input type="text" [(ngModel)]="formData.firstName" class="w-full px-4 py-2 border rounded-xl">
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Nom *</label>
              <input type="text" [(ngModel)]="formData.lastName" class="w-full px-4 py-2 border rounded-xl">
            </div>
          </div>
          
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input type="email" [(ngModel)]="formData.email" class="w-full px-4 py-2 border rounded-xl">
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
              <input type="text" [(ngModel)]="formData.phone" class="w-full px-4 py-2 border rounded-xl">
            </div>
          </div>
          
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Type</label>
              <select [(ngModel)]="formData.type" class="w-full px-4 py-2 border rounded-xl">
                <option value="particulier">Particulier</option>
                <option value="professionnel">Professionnel</option>
                <option value="promoteur">Promoteur</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Rôle</label>
              <select [(ngModel)]="formData.role" class="w-full px-4 py-2 border rounded-xl">
                <option value="vendeur">Vendeur</option>
                <option value="acheteur">Acheteur</option>
                <option value="bailleur">Bailleur</option>
                <option value="locataire">Locataire</option>
                <option value="mandant">Mandant</option>
              </select>
            </div>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Ville</label>
            <input type="text" [(ngModel)]="formData.city" class="w-full px-4 py-2 border rounded-xl">
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Notes</label>
            <textarea [(ngModel)]="formData.notes" rows="3" class="w-full px-4 py-2 border rounded-xl"></textarea>
          </div>
        </div>
        
        <div class="flex gap-3 mt-6">
          <button (click)="save()" class="flex-1 bg-green-600 text-white py-3 rounded-xl hover:bg-green-700">
            💾 Enregistrer
          </button>
          <button (click)="close.emit()" class="flex-1 bg-gray-500 text-white py-3 rounded-xl hover:bg-gray-600">
            Annuler
          </button>
        </div>
      </div>
    </div>
  `
})
export class ContactFormComponent {
  close = output();
  saved = output();
  private contactService = inject(ContactService);
  
  formData = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    type: 'particulier' as const,
    role: 'acheteur' as const,
    city: '',
    notes: ''
  };
  
  save() {
    if (!this.formData.firstName || !this.formData.lastName) {
      alert('Veuillez remplir le prénom et le nom');
      return;
    }
    this.contactService.addContact(this.formData);
    alert('✅ Contact ajouté avec succès');
    this.saved.emit();
    this.close.emit();
  }
}
