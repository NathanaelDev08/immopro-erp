import { Component, output, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VisitService } from '../core/services/visit.service';
import { PropertyService } from '../core/services/property.service';
import { ContactService } from '../core/services/contact.service';

@Component({
  selector: 'app-visit-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50" (click)="close.emit()">
      <div class="bg-white rounded-2xl p-6 w-full max-w-2xl mx-4" (click)="$event.stopPropagation()">
        
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-2xl font-bold text-primary">📅 Planifier une visite</h2>
          <button (click)="close.emit()" class="text-gray-400 hover:text-gray-600 text-2xl">&times;</button>
        </div>
        
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Bien *</label>
            <select [(ngModel)]="formData.propertyId" class="w-full px-4 py-2 border rounded-xl">
              <option value="">Sélectionner un bien</option>
              @for (property of properties(); track property.id) {
                <option [value]="property.id">{{ property.title }} - {{ property.city }}</option>
              }
            </select>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Client *</label>
            <select [(ngModel)]="formData.contactId" class="w-full px-4 py-2 border rounded-xl">
              <option value="">Sélectionner un client</option>
              @for (contact of contacts(); track contact.id) {
                <option [value]="contact.id">{{ contact.firstName }} {{ contact.lastName }}</option>
              }
            </select>
          </div>
          
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Date *</label>
              <input type="date" [(ngModel)]="formData.date" class="w-full px-4 py-2 border rounded-xl">
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Heure *</label>
              <input type="time" [(ngModel)]="formData.time" class="w-full px-4 py-2 border rounded-xl">
            </div>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Notes</label>
            <textarea [(ngModel)]="formData.notes" rows="3" class="w-full px-4 py-2 border rounded-xl" 
                      placeholder="Informations supplémentaires..."></textarea>
          </div>
        </div>
        
        <div class="flex gap-3 mt-6">
          <button (click)="save()" class="flex-1 bg-green-600 text-white py-3 rounded-xl hover:bg-green-700">
            💾 Planifier
          </button>
          <button (click)="close.emit()" class="flex-1 bg-gray-500 text-white py-3 rounded-xl hover:bg-gray-600">
            Annuler
          </button>
        </div>
      </div>
    </div>
  `
})
export class VisitFormComponent implements OnInit {
  close = output();
  saved = output();
  
  private visitService = inject(VisitService);
  private propertyService = inject(PropertyService);
  private contactService = inject(ContactService);
  
  properties = this.propertyService.properties;
  contacts = this.contactService.contacts;
  
  formData = {
    propertyId: '',
    propertyTitle: '',
    contactId: '',
    contactName: '',
    date: '',
    time: '',
    notes: '',
    status: 'planifiee' as const
  };
  
  ngOnInit() {
    // Initialisation
  }
  
  save() {
    if (!this.formData.propertyId || !this.formData.contactId || !this.formData.date || !this.formData.time) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }
    
    const property = this.properties().find(p => p.id === this.formData.propertyId);
    const contact = this.contacts().find(c => c.id === this.formData.contactId);
    
    this.visitService.addVisit({
      propertyId: this.formData.propertyId,
      propertyTitle: property?.title || '',
      contactId: this.formData.contactId,
      contactName: `${contact?.firstName} ${contact?.lastName}`,
      date: new Date(this.formData.date),
      time: this.formData.time,
      status: 'planifiee',
      notes: this.formData.notes
    });
    
    alert('✅ Visite planifiée avec succès');
    this.saved.emit();
    this.close.emit();
  }
}
