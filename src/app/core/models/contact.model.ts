// ============================================
// MODEL CONTACT - Personne (propriétaire, acheteur, locataire)
// ============================================

export interface Contact {
  id: string;
  firstName: string;            // Prénom
  lastName: string;             // Nom
  email: string;                // Email
  phone: string;                // Téléphone
  type: ContactType;           // Type de contact
  role: ContactRole;           // Rôle (vendeur, acheteur, etc.)
  createdAt: Date;
}

export type ContactType = 'particulier' | 'professionnel' | 'promoteur';
export type ContactRole = 'vendeur' | 'acheteur' | 'bailleur' | 'locataire' | 'mandant';
