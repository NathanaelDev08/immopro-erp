import { Injectable, signal } from '@angular/core';

export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  type: 'particulier' | 'professionnel' | 'promoteur';
  role: 'vendeur' | 'acheteur' | 'bailleur' | 'locataire' | 'mandant';
  city: string;
  notes: string;
  createdAt: Date;
}

@Injectable({ providedIn: 'root' })
export class ContactService {
  private contactsSignal = signal<Contact[]>([]);
  contacts = this.contactsSignal.asReadonly();
  
  constructor() {
    this.loadMockData();
  }
  
  private loadMockData() {
    const mockContacts: Contact[] = [
      {
        id: '1',
        firstName: 'Jean',
        lastName: 'Konan',
        email: 'jean.konan@email.com',
        phone: '+225 07 12 34 56',
        type: 'particulier',
        role: 'vendeur',
        city: 'Cocody',
        notes: 'Client sérieux, cherche villa',
        createdAt: new Date()
      },
      {
        id: '2',
        firstName: 'Marie',
        lastName: 'Diop',
        email: 'marie.diop@email.com',
        phone: '+225 07 65 43 21',
        type: 'particulier',
        role: 'acheteur',
        city: 'Plateau',
        notes: 'Budget max 50M FCFA',
        createdAt: new Date()
      },
      {
        id: '3',
        firstName: 'Amadou',
        lastName: 'Traoré',
        email: 'amadou.traore@email.com',
        phone: '+225 07 98 76 54',
        type: 'professionnel',
        role: 'locataire',
        city: 'Yopougon',
        notes: 'Cherche appartement 3 chambres',
        createdAt: new Date()
      }
    ];
    this.contactsSignal.set(mockContacts);
  }
  
  getAllContacts(): Contact[] {
    return this.contactsSignal();
  }
  
  addContact(contact: Omit<Contact, 'id' | 'createdAt'>): void {
    const newContact: Contact = {
      ...contact,
      id: Date.now().toString(),
      createdAt: new Date()
    };
    this.contactsSignal.set([...this.contactsSignal(), newContact]);
  }
  
  updateContact(id: string, updates: Partial<Contact>): void {
    const contacts = this.contactsSignal();
    const index = contacts.findIndex(c => c.id === id);
    if (index !== -1) {
      const updated = { ...contacts[index], ...updates };
      const newContacts = [...contacts];
      newContacts[index] = updated;
      this.contactsSignal.set(newContacts);
    }
  }
  
  deleteContact(id: string): void {
    const filtered = this.contactsSignal().filter(c => c.id !== id);
    this.contactsSignal.set(filtered);
  }
  
  searchContacts(term: string): Contact[] {
    if (!term) return this.contactsSignal();
    const lowerTerm = term.toLowerCase();
    return this.contactsSignal().filter(c => 
      c.firstName.toLowerCase().includes(lowerTerm) ||
      c.lastName.toLowerCase().includes(lowerTerm) ||
      c.email.toLowerCase().includes(lowerTerm) ||
      c.phone.includes(lowerTerm)
    );
  }
}
