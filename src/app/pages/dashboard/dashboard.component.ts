import { Component, inject, OnInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PropertyService } from '../../core/services/property.service';
import { ContactService } from '../../core/services/contact.service';
import { VisitService } from '../../core/services/visit.service';
import { PdfService } from '../../core/services/pdf.service';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-6">
      <div class="flex justify-between items-center mb-6">
        <div>
          <h1 class="text-3xl font-bold text-primary">Tableau de bord</h1>
          <p class="text-gray-500">Bienvenue sur votre interface de gestion immobilière</p>
        </div>
        <div class="flex gap-3">
          <button (click)="exportReport()" class="bg-secondary text-white px-4 py-2 rounded-xl hover:bg-secondary/90">
            📊 Exporter rapport
          </button>
        </div>
      </div>
      
      <!-- Cartes statistiques -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div class="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-2xl shadow-lg transform hover:scale-105 transition">
          <p class="text-sm opacity-90">CA VENTES</p>
          <p class="text-2xl font-bold mt-2">{{ stats.caVentes | number:'1.0-0' }} FCFA</p>
          <p class="text-xs opacity-80 mt-2">↑ 15% vs mois dernier</p>
        </div>
        <div class="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-2xl shadow-lg transform hover:scale-105 transition">
          <p class="text-sm opacity-90">CA LOCATION</p>
          <p class="text-2xl font-bold mt-2">{{ stats.caLocation | number:'1.0-0' }} FCFA</p>
          <p class="text-xs opacity-80 mt-2">↑ 8% vs mois dernier</p>
        </div>
        <div class="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-2xl shadow-lg transform hover:scale-105 transition">
          <p class="text-sm opacity-90">BIENS DISPONIBLES</p>
          <p class="text-3xl font-bold mt-2">{{ stats.disponibles }}</p>
          <p class="text-xs opacity-80 mt-2">Sur {{ stats.total }} biens</p>
        </div>
        <div class="bg-gradient-to-r from-teal-500 to-teal-600 text-white p-6 rounded-2xl shadow-lg transform hover:scale-105 transition">
          <p class="text-sm opacity-90">TAUX CONVERSION</p>
          <p class="text-3xl font-bold mt-2">{{ conversionRate }}%</p>
          <p class="text-xs opacity-80 mt-2">Visites → Ventes</p>
        </div>
      </div>
      
      <!-- Graphiques -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <!-- Graphique CA -->
        <div class="bg-white rounded-2xl shadow-sm p-6">
          <h2 class="text-xl font-bold text-primary mb-4">📈 Évolution du CA</h2>
          <canvas #caChart></canvas>
        </div>
        
        <!-- Graphique Répartition -->
        <div class="bg-white rounded-2xl shadow-sm p-6">
          <h2 class="text-xl font-bold text-primary mb-4">🥧 Répartition des biens</h2>
          <canvas #repartitionChart></canvas>
        </div>
      </div>
      
      <!-- Derniers biens et visites -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="bg-white rounded-2xl shadow-sm p-6">
          <div class="flex justify-between items-center mb-4">
            <h2 class="text-xl font-bold text-primary">🏠 Derniers biens</h2>
            <button (click)="generateBiensReport()" class="text-primary text-sm hover:underline">📄 Export PDF</button>
          </div>
          <div class="space-y-3">
            @for (property of properties().slice(0, 5); track property.id) {
              <div class="flex justify-between items-center p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
                <div>
                  <p class="font-semibold">{{ property.title }}</p>
                  <p class="text-sm text-gray-500">{{ property.city }} - {{ property.surface }}m²</p>
                </div>
                <div class="text-right">
                  <p class="font-bold text-primary">{{ property.price | number:'1.0-0' }} FCFA</p>
                  <span class="text-xs px-2 py-1 rounded-full"
                        [class.bg-green-100]="property.status === 'disponible'"
                        [class.text-green-700]="property.status === 'disponible'">
                    {{ property.status }}
                  </span>
                </div>
              </div>
            }
          </div>
        </div>
        
        <div class="bg-white rounded-2xl shadow-sm p-6">
          <div class="flex justify-between items-center mb-4">
            <h2 class="text-xl font-bold text-primary">📅 Prochaines visites</h2>
            <button (click)="generateVisitesReport()" class="text-primary text-sm hover:underline">📄 Export PDF</button>
          </div>
          <div class="space-y-3">
            @for (visit of visits().slice(0, 5); track visit.id) {
              <div class="flex justify-between items-center p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
                <div>
                  <p class="font-semibold">{{ visit.propertyTitle }}</p>
                  <p class="text-sm text-gray-500">{{ visit.contactName }}</p>
                </div>
                <div class="text-right">
                  <p class="text-sm font-medium">{{ visit.date | date:'dd/MM/yyyy' }}</p>
                  <p class="text-xs text-gray-500">{{ visit.time }}</p>
                </div>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `
})
export class DashboardComponent implements OnInit {
  @ViewChild('caChart') caChartRef!: ElementRef;
  @ViewChild('repartitionChart') repartitionChartRef!: ElementRef;
  
  private propertyService = inject(PropertyService);
  private contactService = inject(ContactService);
  private visitService = inject(VisitService);
  private pdfService = inject(PdfService);
  
  properties = this.propertyService.properties;
  contacts = this.contactService.contacts;
  visits = this.visitService.visits;
  stats = { total: 0, disponibles: 0, vendus: 0, loues: 0, caVentes: 0, caLocation: 0 };
  conversionRate = 0;
  
  private caChart: Chart | null = null;
  private repartitionChart: Chart | null = null;
  
  ngOnInit() {
    this.stats = this.propertyService.getStats();
    this.calculateConversionRate();
  }
  
  ngAfterViewInit() {
    this.initCharts();
  }
  
  calculateConversionRate() {
    const totalVisits = this.visits().length;
    const ventes = this.stats.vendus;
    this.conversionRate = totalVisits > 0 ? Math.round((ventes / totalVisits) * 100) : 0;
  }
  
  initCharts() {
    // Graphique CA (simulé)
    this.caChart = new Chart(this.caChartRef.nativeElement, {
      type: 'line',
      data: {
        labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'],
        datasets: [
          {
            label: 'CA Ventes',
            data: [125000, 150000, 98000, 210000, 180000, 245000, 290000, 310000, 280000, 350000, 420000, 380000],
            borderColor: '#16a34a',
            backgroundColor: 'rgba(22, 163, 74, 0.1)',
            tension: 0.4,
            fill: true
          },
          {
            label: 'CA Location',
            data: [45000, 48000, 52000, 55000, 58000, 62000, 65000, 68000, 72000, 75000, 78000, 82000],
            borderColor: '#3b82f6',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            tension: 0.4,
            fill: true
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: { position: 'bottom' }
        }
      }
    });
    
    // Graphique répartition des biens
    this.repartitionChart = new Chart(this.repartitionChartRef.nativeElement, {
      type: 'doughnut',
      data: {
        labels: ['Disponibles', 'Vendus', 'Loués', 'En mandat'],
        datasets: [{
          data: [
            this.stats.disponibles,
            this.stats.vendus,
            this.stats.loues,
            this.properties().filter(p => p.status === 'mandat').length
          ],
          backgroundColor: ['#16a34a', '#ef4444', '#3b82f6', '#c59b27'],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: { position: 'bottom' }
        }
      }
    });
  }
  
  exportReport() {
    alert('📊 Rapport exporté en PDF (fonctionnalité à venir)');
  }
  
  generateBiensReport() {
    const property = this.properties()[0];
    if (property) {
      this.pdfService.generateMandat(property.id);
    }
  }
  
  generateVisitesReport() {
    const visit = this.visits()[0];
    if (visit) {
      this.pdfService.generateVisitReport(visit);
    }
  }
}
