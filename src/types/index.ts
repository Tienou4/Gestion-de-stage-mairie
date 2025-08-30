export interface Stagiaire {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  serviceId: string;
  tuteurId: string;
  dateDebut: string;
  dateFin: string;
  statut: 'en_cours' | 'termine' | 'a_venir';
  niveau: string;
  ecole: string;
  photo?: string;
}

export interface Service {
  id: string;
  nom: string;
  responsable: string;
  description: string;
  email: string;
  telephone: string;
  nombreStagiaires: number;
}

export interface Tuteur {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  serviceId: string;
  poste: string;
  nombreStagiaires: number;
}

export interface DashboardStats {
  totalStagiaires: number;
  stagiaresActifs: number;
  stagiaresTermines: number;
  stagiaresAVenir: number;
  totalServices: number;
  totalTuteurs: number;
}