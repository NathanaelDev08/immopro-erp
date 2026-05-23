import { Injectable, inject } from '@angular/core';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { PropertyService } from './property.service';
import { ContactService } from './contact.service';
import { VisitService } from './visit.service';

@Injectable({ providedIn: 'root' })
export class PdfService {
  private propertyService = inject(PropertyService);
  private contactService = inject(ContactService);
  private visitService = inject(VisitService);
  
  generateMandat(propertyId: string): void {
    const property = this.propertyService.getPropertyById(propertyId);
    if (!property) return;
    
    const doc = new jsPDF();
    const today = new Date();
    
    doc.setFontSize(20);
    doc.setTextColor(30, 58, 95);
    doc.text('MANDAT DE VENTE', 105, 20, { align: 'center' });
    
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(`Émis le ${today.toLocaleDateString()}`, 105, 30, { align: 'center' });
    
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text('1. IDENTIFICATION DU BIEN', 20, 50);
    
    autoTable(doc, {
      startY: 60,
      head: [['Caractéristique', 'Valeur']],
      body: [
        ['Titre', property.title],
        ['Type', property.type],
        ['Ville', property.city],
        ['Quartier', property.district],
        ['Surface', `${property.surface} m²`],
        ['Prix', `${property.price.toLocaleString()} FCFA`]
      ],
      theme: 'striped',
      headStyles: { fillColor: [30, 58, 95] }
    });
    
    const finalY = (doc as any).lastAutoTable.finalY || 120;
    doc.setFontSize(14);
    doc.text('2. CONDITIONS GÉNÉRALES', 20, finalY + 20);
    
    doc.setFontSize(10);
    doc.text('Le mandant confie à l\'agence la vente du bien décrit ci-dessus.', 20, finalY + 40);
    doc.text('Le mandat est valable pour une durée de 3 mois à compter de la signature.', 20, finalY + 50);
    doc.text('Les honoraires de l\'agence sont de 5% du prix de vente TTC.', 20, finalY + 60);
    
    doc.setFontSize(10);
    doc.text('Fait à Abidjan, le ' + today.toLocaleDateString(), 20, finalY + 90);
    doc.text('Signature du mandant', 20, finalY + 110);
    doc.text('_________________________', 20, finalY + 120);
    
    doc.save(`mandat_${property.id}.pdf`);
  }
  
  generateVisitReport(visit: any): void {
    const doc = new jsPDF();
    
    doc.setFontSize(20);
    doc.setTextColor(30, 58, 95);
    doc.text('RAPPORT DE VISITE', 105, 20, { align: 'center' });
    
    doc.setFontSize(10);
    doc.text(`Date de visite: ${new Date(visit.date).toLocaleDateString()}`, 20, 50);
    doc.text(`Heure: ${visit.time}`, 20, 60);
    doc.text(`Bien: ${visit.propertyTitle}`, 20, 70);
    doc.text(`Client: ${visit.contactName}`, 20, 80);
    doc.text(`Notes: ${visit.notes || 'Aucune note'}`, 20, 100);
    
    doc.save(`rapport_visite_${visit.id}.pdf`);
  }
  
  generateQuittance(property: any, month: string, amount: number): void {
    const doc = new jsPDF();
    
    doc.setFontSize(20);
    doc.setTextColor(30, 58, 95);
    doc.text('QUITTANCE DE LOYER', 105, 20, { align: 'center' });
    
    doc.setFontSize(12);
    doc.text(`Période: ${month}`, 20, 50);
    doc.text(`Bien: ${property.title} - ${property.city}`, 20, 60);
    doc.text(`Montant: ${amount.toLocaleString()} FCFA`, 20, 70);
    doc.text(`Date de paiement: ${new Date().toLocaleDateString()}`, 20, 80);
    
    doc.text('Cachet de l\'agence', 20, 120);
    doc.text('_________________________', 20, 130);
    
    doc.save(`quittance_${month.replace('/', '_')}.pdf`);
  }
}
