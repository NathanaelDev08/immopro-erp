import { Injectable, signal } from '@angular/core';

export interface Property {
  id: string;
  title: string;
  type: string;
  city: string;
  district: string;
  surface: number;
  price: number;
  status: 'disponible' | 'vendu' | 'loue' | 'mandat';
  description: string;
  photos: string[];
  createdAt: Date;
}

@Injectable({ providedIn: 'root' })
export class PropertyService {
  private propertiesSignal = signal<Property[]>([]);
  properties = this.propertiesSignal.asReadonly();
  
  constructor() {
    this.loadMockData();
  }
  
  private loadMockData() {
    const mockProperties: Property[] = [
      {
        id: '1',
        title: 'Villa moderne avec piscine',
        type: 'villa',
        city: 'Cocody',
        district: 'Ambassades',
        surface: 350,
        price: 250000000,
        status: 'disponible',
        description: 'Magnifique villa avec piscine, 4 chambres',
        photos: [],
        createdAt: new Date()
      },
      {
        id: '2',
        title: 'Appartement 3 chambres',
        type: 'appartement',
        city: 'Plateau',
        district: 'Centre',
        surface: 120,
        price: 850000,
        status: 'mandat',
        description: 'Bel appartement en centre-ville',
        photos: [],
        createdAt: new Date()
      },
      {
        id: '3',
        title: 'Terrain commercial',
        type: 'terrain',
        city: 'Yopougon',
        district: 'Zone industrielle',
        surface: 1500,
        price: 150000000,
        status: 'vendu',
        description: 'Terrain idéal pour commerce',
        photos: [],
        createdAt: new Date()
      }
    ];
    this.propertiesSignal.set(mockProperties);
  }
  
  getAllProperties(): Property[] {
    return this.propertiesSignal();
  }
  
  getPropertyById(id: string): Property | undefined {
    return this.propertiesSignal().find(p => p.id === id);
  }
  
  addProperty(property: Omit<Property, 'id' | 'createdAt'>): void {
    const newProperty: Property = {
      ...property,
      id: Date.now().toString(),
      createdAt: new Date()
    };
    this.propertiesSignal.set([...this.propertiesSignal(), newProperty]);
  }
  
  updateProperty(id: string, updates: Partial<Property>): void {
    const currentProperties = this.propertiesSignal();
    const index = currentProperties.findIndex(p => p.id === id);
    if (index !== -1) {
      const updatedProperty = { ...currentProperties[index], ...updates };
      const newProperties = [...currentProperties];
      newProperties[index] = updatedProperty;
      this.propertiesSignal.set(newProperties);
    }
  }
  
  deleteProperty(id: string): void {
    const filteredProperties = this.propertiesSignal().filter(p => p.id !== id);
    this.propertiesSignal.set(filteredProperties);
  }
  
  searchProperties(criteria: { searchTerm?: string; city?: string; type?: string; status?: string }): Property[] {
    return this.propertiesSignal().filter(property => {
      if (criteria.searchTerm) {
        const term = criteria.searchTerm.toLowerCase();
        const matchTitle = property.title.toLowerCase().includes(term);
        const matchCity = property.city.toLowerCase().includes(term);
        const matchDistrict = property.district.toLowerCase().includes(term);
        if (!matchTitle && !matchCity && !matchDistrict) return false;
      }
      if (criteria.city && property.city !== criteria.city) return false;
      if (criteria.type && property.type !== criteria.type) return false;
      if (criteria.status && property.status !== criteria.status) return false;
      return true;
    });
  }
  
  getStats() {
    const properties = this.propertiesSignal();
    return {
      total: properties.length,
      disponibles: properties.filter(p => p.status === 'disponible').length,
      vendus: properties.filter(p => p.status === 'vendu').length,
      loues: properties.filter(p => p.status === 'loue').length,
      caVentes: properties
        .filter(p => p.status === 'vendu')
        .reduce((sum, p) => sum + p.price, 0),
      caLocation: properties
        .filter(p => p.status === 'loue')
        .reduce((sum, p) => sum + p.price, 0)
    };
  }
}
