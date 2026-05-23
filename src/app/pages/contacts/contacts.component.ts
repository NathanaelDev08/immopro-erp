import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactService } from '../../core/services/contact.service';
import { ContactFormComponent } from '../../contact-form/contact-form.component';

@Component({
  selector: 'app-contacts',
  standalone: true,
  imports: [CommonModule, ContactFormComponent],
  template: `
    <div class="p-6">
      <div class="flex justify-between items-center mb-6">
        <div>
          <h1 class="text-3xl font-bold text-primary">👥 Contacts</h1>
          <p class="text-gray-500">Gérez vos clients et partenaires</p>
        </div>
        <button (click)="showForm = true" class="bg-primary text-white px-5 py-2.5 rounded-xl hover:bg-primary-dark">
          ➕ Nouveau contact
        </button>
      </div>
      
      <div class="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-gray-50 border-b">
              <tr class="text-left text-gray-600 text-sm">
                <th class="px-6 py-4">Nom complet</th>
                <th class="px-6 py-4">Email</th>
                <th class="px-6 py-4">Téléphone</th>
                <th class="px-6 py-4">Type</th>
                <th class="px-6 py-4">Rôle</th>
                <th class="px-6 py-4">Ville</th>
              </tr>
            </thead>
            <tbody>
              @for (contact of contacts(); track contact.id) {
                <tr class="border-b hover:bg-gray-50">
                  <td class="px-6 py-4 font-medium">{{ contact.firstName }} {{ contact.lastName }}</td>
                  <td class="px-6 py-4">{{ contact.email }}</td>
                  <td class="px-6 py-4">{{ contact.phone }}</td>
                  <td class="px-6 py-4">{{ contact.type }}</td>
                  <td class="px-6 py-4">{{ contact.role }}</td>
                  <td class="px-6 py-4">{{ contact.city }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
    
    @if (showForm) {
      <app-contact-form (close)="showForm = false; refresh()" (saved)="refresh()"></app-contact-form>
    }
  `
})
export class ContactsComponent {
  private contactService = inject(ContactService);
  contacts = this.contactService.contacts;
  showForm = false;
  
  refresh() {
    // Force refresh
  }
}
