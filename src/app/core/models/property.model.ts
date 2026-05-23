// ============================================
// MODEL PROPERTY - Bien Immobilier
// ============================================
// Ce fichier définit la structure d'un bien immobilier
// C'est comme un formulaire qui dit quelles informations on doit stocker

export interface Property {
  id: string;                    // Identifiant unique
  reference: string;             // Référence ex: IM-2026-001
  title: string;                 // Titre du bien
  type: PropertyType;           // Type: Appartement, Villa, etc.
  transactionType: 'sale' | 'rent' | 'both';  // Vente, Location ou les deux
  status: PropertyStatus;       // Disponible, Vendu, Loué, etc.
  
  // Localisation
  city: string;                 // Ville
  district: string;             // Quartier
  address: string;              // Adresse complète
  
  // Caractéristiques
  surface: number;              // Surface en m²
  bedrooms: number;             // Nombre de chambres
  bathrooms: number;            // Nombre de salles de bain
  description: string;          // Description longue
  
  // Prix
  price: number;                // Prix de vente ou loyer mensuel
  
  // Photos
  photos: string[];             // URLs des photos
  
  // Métadonnées
  createdAt: Date;              // Date de création
  updatedAt: Date;              // Date de dernière modification
  views: number;                // Nombre de vues
}

export type PropertyType = 'appartement' | 'villa' | 'maison' | 'terrain' | 'commercial' | 'bureau';
export type PropertyStatus = 'disponible' | 'sous_compromis' | 'vendu' | 'loue' | 'retire';
