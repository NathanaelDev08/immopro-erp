import { Injectable, signal } from '@angular/core';

export interface Visit {
  id: string;
  propertyId: string;
  propertyTitle: string;
  contactId: string;
  contactName: string;
  date: Date;
  time: string;
  status: 'planifiee' | 'effectuee' | 'annulee' | 'absent';
  feedback?: string;
  notes?: string;
  createdAt: Date;
}

@Injectable({ providedIn: 'root' })
export class VisitService {
  private visitsSignal = signal<Visit[]>([]);
  visits = this.visitsSignal.asReadonly();
  
  constructor() {
    this.loadMockData();
  }
  
  private loadMockData() {
    const mockVisits: Visit[] = [
      {
        id: '1',
        propertyId: '1',
        propertyTitle: 'Villa moderne avec piscine',
        contactId: '2',
        contactName: 'Marie Diop',
        date: new Date(),
        time: '14:30',
        status: 'planifiee',
        notes: 'Client très intéressé',
        createdAt: new Date()
      },
      {
        id: '2',
        propertyId: '2',
        propertyTitle: 'Appartement 3 chambres',
        contactId: '3',
        contactName: 'Amadou Traoré',
        date: new Date(Date.now() + 86400000),
        time: '10:00',
        status: 'planifiee',
        createdAt: new Date()
      }
    ];
    this.visitsSignal.set(mockVisits);
  }
  
  getAllVisits(): Visit[] {
    return this.visitsSignal();
  }
  
  addVisit(visit: Omit<Visit, 'id' | 'createdAt'>): void {
    const newVisit: Visit = {
      ...visit,
      id: Date.now().toString(),
      createdAt: new Date()
    };
    this.visitsSignal.set([...this.visitsSignal(), newVisit]);
  }
  
  updateVisit(id: string, updates: Partial<Visit>): void {
    const visits = this.visitsSignal();
    const index = visits.findIndex(v => v.id === id);
    if (index !== -1) {
      const updated = { ...visits[index], ...updates };
      const newVisits = [...visits];
      newVisits[index] = updated;
      this.visitsSignal.set(newVisits);
    }
  }
  
  getVisitsByProperty(propertyId: string): Visit[] {
    return this.visitsSignal().filter(v => v.propertyId === propertyId);
  }
  
  getTodaysVisits(): Visit[] {
    const today = new Date().toDateString();
    return this.visitsSignal().filter(v => v.date.toDateString() === today);
  }
}
