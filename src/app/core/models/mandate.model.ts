// ============================================
// MODEL MANDATE - Contrat entre l'agence et le propriétaire
// ============================================

export interface Mandate {
  id: string;
  propertyId: string;           // Référence du bien
  ownerId: string;              // Référence du propriétaire
  type: 'sale' | 'rent' | 'management';  // Type de mandat
  startDate: Date;              // Date de début
  endDate: Date;                // Date de fin
  commissionRate: number;       // Taux de commission (%)
  status: 'active' | 'expired' | 'completed';
  signed: boolean;              // Signé ou non
  documentUrl?: string;         // URL du PDF signé
}
