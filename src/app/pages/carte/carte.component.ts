import { Component, inject, AfterViewInit, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import * as L from 'leaflet';
import { PropertyService, Property } from '../../core/services/property.service';

// Correction des icônes Leaflet par défaut
const iconRetinaUrl = 'assets/marker-icon-2x.png';
const iconUrl = 'assets/marker-icon.png';
const shadowUrl = 'assets/marker-shadow.png';
const iconDefault = L.icon({
  iconRetinaUrl,
  iconUrl,
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  tooltipAnchor: [16, -28],
  shadowSize: [41, 41]
});
L.Marker.prototype.options.icon = iconDefault;

@Component({
  selector: 'app-carte',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-6">
      <div class="flex justify-between items-center mb-6">
        <div>
          <h1 class="text-3xl font-bold text-primary">🗺️ Carte des biens</h1>
          <p class="text-gray-500">Visualisez tous vos biens immobiliers sur la carte</p>
        </div>
        <div class="flex gap-2">
          <button (click)="filterByStatus('all')" 
                  class="px-4 py-2 rounded-xl border"
                  [class.bg-primary]="selectedStatus === 'all'"
                  [class.text-white]="selectedStatus === 'all'"
                  [class.border-primary]="selectedStatus === 'all'">
            Tous
          </button>
          <button (click)="filterByStatus('disponible')" 
                  class="px-4 py-2 rounded-xl border"
                  [class.bg-green-500]="selectedStatus === 'disponible'"
                  [class.text-white]="selectedStatus === 'disponible'">
            Disponibles
          </button>
          <button (click)="filterByStatus('vendu')" 
                  class="px-4 py-2 rounded-xl border"
                  [class.bg-red-500]="selectedStatus === 'vendu'"
                  [class.text-white]="selectedStatus === 'vendu'">
            Vendus
          </button>
          <button (click)="filterByStatus('loue')" 
                  class="px-4 py-2 rounded-xl border"
                  [class.bg-blue-500]="selectedStatus === 'loue'"
                  [class.text-white]="selectedStatus === 'loue'">
            Loués
          </button>
        </div>
      </div>
      
      <!-- Statistiques -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div class="bg-white rounded-xl p-4 shadow-sm">
          <p class="text-gray-500 text-sm">Total biens</p>
          <p class="text-2xl font-bold text-primary">{{ allProperties.length }}</p>
        </div>
        <div class="bg-white rounded-xl p-4 shadow-sm">
          <p class="text-gray-500 text-sm">Disponibles</p>
          <p class="text-2xl font-bold text-green-600">{{ availableCount }}</p>
        </div>
        <div class="bg-white rounded-xl p-4 shadow-sm">
          <p class="text-gray-500 text-sm">Vendus</p>
          <p class="text-2xl font-bold text-red-600">{{ soldCount }}</p>
        </div>
        <div class="bg-white rounded-xl p-4 shadow-sm">
          <p class="text-gray-500 text-sm">Loués</p>
          <p class="text-2xl font-bold text-blue-600">{{ rentedCount }}</p>
        </div>
      </div>
      
      <!-- Carte -->
      <div class="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div id="map" style="height: 500px; width: 100%;"></div>
      </div>
      
      <!-- Légende -->
      <div class="mt-4 flex gap-6 justify-center">
        <div class="flex items-center gap-2">
          <div class="w-4 h-4 rounded-full bg-green-500"></div>
          <span class="text-sm">Disponible</span>
        </div>
        <div class="flex items-center gap-2">
          <div class="w-4 h-4 rounded-full bg-red-500"></div>
          <span class="text-sm">Vendu</span>
        </div>
        <div class="flex items-center gap-2">
          <div class="w-4 h-4 rounded-full bg-blue-500"></div>
          <span class="text-sm">Loué</span>
        </div>
        <div class="flex items-center gap-2">
          <div class="w-4 h-4 rounded-full bg-yellow-500"></div>
          <span class="text-sm">En mandat</span>
        </div>
      </div>
    </div>
  `
})
export class CarteComponent implements AfterViewInit, OnInit {
  private propertyService = inject(PropertyService);
  
  allProperties: Property[] = [];
  filteredProperties: Property[] = [];
  selectedStatus: string = 'all';
  availableCount = 0;
  soldCount = 0;
  rentedCount = 0;
  
  private map: L.Map | null = null;
  private markers: L.Marker[] = [];
  
  ngOnInit() {
    this.allProperties = this.propertyService.getAllProperties();
    this.updateCounts();
    this.filteredProperties = [...this.allProperties];
  }
  
  updateCounts() {
    this.availableCount = this.allProperties.filter(p => p.status === 'disponible').length;
    this.soldCount = this.allProperties.filter(p => p.status === 'vendu').length;
    this.rentedCount = this.allProperties.filter(p => p.status === 'loue').length;
  }
  
  filterByStatus(status: string) {
    this.selectedStatus = status;
    if (status === 'all') {
      this.filteredProperties = [...this.allProperties];
    } else {
      this.filteredProperties = this.allProperties.filter(p => p.status === status);
    }
    this.updateMarkers();
  }
  
  ngAfterViewInit() {
    this.initMap();
  }
  
  private initMap() {
    // Centre sur Abidjan par défaut
    this.map = L.map('map').setView([5.359952, -4.008256], 13);
    
    // Ajouter le fond de carte OpenStreetMap
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; CartoDB',
      subdomains: 'abcd',
      maxZoom: 19,
      minZoom: 3
    }).addTo(this.map);
    
    this.updateMarkers();
  }
  
  private updateMarkers() {
    // Supprimer les anciens marqueurs
    this.markers.forEach(marker => marker.remove());
    this.markers = [];
    
    // Ajouter les nouveaux marqueurs
    this.filteredProperties.forEach((property, index) => {
      // Simuler des coordonnées GPS basées sur la ville
      const coords = this.getCoordinatesForCity(property.city, index);
      
      // Choisir la couleur selon le statut
      let markerColor = '';
      switch (property.status) {
        case 'disponible': markerColor = 'green'; break;
        case 'vendu': markerColor = 'red'; break;
        case 'loue': markerColor = 'blue'; break;
        default: markerColor = 'gold';
      }
      
      // Créer une icône personnalisée
      const customIcon = L.divIcon({
        className: 'custom-marker',
        html: `<div style="background-color: ${markerColor}; width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 16px; box-shadow: 0 2px 5px rgba(0,0,0,0.3); border: 2px solid white;">
                🏠
               </div>`,
        iconSize: [30, 30],
        popupAnchor: [0, -15]
      });
      
      const marker = L.marker(coords, { icon: customIcon }).addTo(this.map!);
      
      // Ajouter un popup avec les infos du bien
      marker.bindPopup(`
        <div style="min-width: 200px;">
          <h3 style="font-weight: bold; margin-bottom: 5px;">${property.title}</h3>
          <p style="margin: 5px 0;">📍 ${property.city} - ${property.district}</p>
          <p style="margin: 5px 0; color: #1e3a5f; font-weight: bold;">💰 ${property.price.toLocaleString()} FCFA</p>
          <p style="margin: 5px 0;">📐 ${property.surface} m²</p>
          <p style="margin: 5px 0;">
            <span style="background: ${markerColor}; color: white; padding: 2px 8px; border-radius: 20px; font-size: 12px;">
              ${property.status}
            </span>
          </p>
          <button onclick="alert('Fiche détaillée à venir')" 
                  style="margin-top: 10px; background: #1e3a5f; color: white; border: none; padding: 5px 10px; border-radius: 5px; cursor: pointer;">
            Voir détails
          </button>
        </div>
      `);
      
      this.markers.push(marker);
    });
    
    // Ajuster la vue pour voir tous les marqueurs
    if (this.markers.length > 0) {
      const group = L.featureGroup(this.markers);
      this.map!.fitBounds(group.getBounds().pad(0.1));
    }
  }
  
  private getCoordinatesForCity(city: string, index: number): [number, number] {
    // Coordonnées des principales villes d'Abidjan
    const coordinates: { [key: string]: [number, number] } = {
      'Cocody': [5.359952, -4.008256],
      'Plateau': [5.336455, -4.026705],
      'Yopougon': [5.325171, -4.063684],
      'Abidjan': [5.359952, -4.008256],
      'Marcory': [5.309064, -4.003807],
      'Koumassi': [5.295784, -3.972099],
      'Port-Bouët': [5.267523, -3.959234],
      'Treichville': [5.299081, -4.012816],
      'Adjamé': [5.337478, -4.031863],
      'Attécoubé': [5.335514, -4.034653]
    };
    
    // Ajouter un petit décalage pour ne pas superposer les points
    const baseCoord = coordinates[city] || [5.359952 + (index * 0.01), -4.008256 + (index * 0.01)];
    return [baseCoord[0] + (index * 0.002), baseCoord[1] + (index * 0.002)];
  }
}
