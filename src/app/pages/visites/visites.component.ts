import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VisitService } from '../../core/services/visit.service';
import { VisitFormComponent } from '../../visit-form/visit-form.component';

@Component({
  selector: 'app-visites',
  standalone: true,
  imports: [CommonModule, VisitFormComponent],
  template: `
    <div class="p-6">
      <div class="flex justify-between items-center mb-6">
        <div>
          <h1 class="text-3xl font-bold text-primary">📅 Visites</h1>
          <p class="text-gray-500">Planifiez et suivez vos visites</p>
        </div>
        <button (click)="showForm = true" class="bg-primary text-white px-5 py-2.5 rounded-xl hover:bg-primary-dark">
          📅 Planifier visite
        </button>
      </div>
      
      <div class="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-gray-50 border-b">
              <tr class="text-left text-gray-600 text-sm">
                <th class="px-6 py-4">Bien</th>
                <th class="px-6 py-4">Client</th>
                <th class="px-6 py-4">Date</th>
                <th class="px-6 py-4">Heure</th>
                <th class="px-6 py-4">Statut</th>
              </tr>
            </thead>
            <tbody>
              @for (visit of visits(); track visit.id) {
                <tr class="border-b hover:bg-gray-50">
                  <td class="px-6 py-4 font-medium">{{ visit.propertyTitle }}</td>
                  <td class="px-6 py-4">{{ visit.contactName }}</td>
                  <td class="px-6 py-4">{{ visit.date | date:'dd/MM/yyyy' }}</td>
                  <td class="px-6 py-4">{{ visit.time }}</td>
                  <td class="px-6 py-4">
                    <span class="px-2 py-1 rounded-full text-xs bg-yellow-100 text-yellow-700">
                      Planifiée
                    </span>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
    
    @if (showForm) {
      <app-visit-form (close)="showForm = false; refresh()" (saved)="refresh()"></app-visit-form>
    }
  `
})
export class VisitesComponent {
  private visitService = inject(VisitService);
  visits = this.visitService.visits;
  showForm = false;
  
  refresh() {}
}
