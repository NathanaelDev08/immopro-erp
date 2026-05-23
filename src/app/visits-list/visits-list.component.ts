import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VisitService } from '../core/services/visit.service';

@Component({
  selector: 'app-visits-list',
  standalone: true,
  imports: [CommonModule],
  template: `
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
              <th class="px-6 py-4">Notes</th>
             </tr>
          </thead>
          <tbody>
            @for (visit of visits(); track visit.id) {
              <tr class="border-b hover:bg-gray-50 transition">
                <td class="px-6 py-4 font-medium">{{ visit.propertyTitle }}</td>
                <td class="px-6 py-4">{{ visit.contactName }}</td>
                <td class="px-6 py-4">{{ visit.date | date:'dd/MM/yyyy' }}</td>
                <td class="px-6 py-4">{{ visit.time }}</td>
                <td class="px-6 py-4">
                  <span class="px-2 py-1 rounded-full text-xs font-medium"
                        [class.bg-yellow-100]="visit.status === 'planifiee'"
                        [class.bg-green-100]="visit.status === 'effectuee'"
                        [class.bg-red-100]="visit.status === 'annulee'"
                        [class.text-yellow-700]="visit.status === 'planifiee'"
                        [class.text-green-700]="visit.status === 'effectuee'"
                        [class.text-red-700]="visit.status === 'annulee'">
                    {{ getStatusLabel(visit.status) }}
                  </span>
                </td>
                <td class="px-6 py-4 text-gray-600">{{ visit.notes || '-' }}</td>
               </tr>
            }
            @empty {
              <tr>
                <td colspan="6" class="text-center py-8 text-gray-500">
                  Aucune visite planifiée
                </td>
               </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class VisitsListComponent {
  private visitService = inject(VisitService);
  visits = this.visitService.visits;
  
  getStatusLabel(status: string): string {
    const labels: Record<string, string> = {
      'planifiee': 'Planifiée',
      'effectuee': 'Effectuée',
      'annulee': 'Annulée',
      'absent': 'Absent'
    };
    return labels[status] || status;
  }
}
