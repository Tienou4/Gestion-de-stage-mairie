import { Stagiaire, Service, Tuteur, DashboardStats } from '@/types';

export const mockServices: Service[] = [
  {
    id: '1',
    nom: 'Ressources Humaines',
    responsable: 'Marie Dubois',
    description: 'Gestion du personnel et des ressources humaines',
    email: 'rh@mairie-example.fr',
    telephone: '01.23.45.67.89',
    nombreStagiaires: 3
  },
  {
    id: '2',
    nom: 'Communication',
    responsable: 'Pierre Martin',
    description: 'Communication institutionnelle et relations publiques',
    email: 'communication@mairie-example.fr',
    telephone: '01.23.45.67.90',
    nombreStagiaires: 2
  },
  {
    id: '3',
    nom: 'Urbanisme',
    responsable: 'Sophie Laurent',
    description: 'Planification urbaine et développement territorial',
    email: 'urbanisme@mairie-example.fr',
    telephone: '01.23.45.67.91',
    nombreStagiaires: 4
  },
  {
    id: '4',
    nom: 'Finances',
    responsable: 'Jean Dupont',
    description: 'Gestion financière et budgétaire',
    email: 'finances@mairie-example.fr',
    telephone: '01.23.45.67.92',
    nombreStagiaires: 1
  }
];

export const mockTuteurs: Tuteur[] = [
  {
    id: '1',
    nom: 'Dubois',
    prenom: 'Marie',
    email: 'marie.dubois@mairie-example.fr',
    telephone: '01.23.45.67.89',
    serviceId: '1',
    poste: 'Responsable RH',
    nombreStagiaires: 2
  },
  {
    id: '2',
    nom: 'Martin',
    prenom: 'Pierre',
    email: 'pierre.martin@mairie-example.fr',
    telephone: '01.23.45.67.90',
    serviceId: '2',
    poste: 'Chargé de communication',
    nombreStagiaires: 2
  },
  {
    id: '3',
    nom: 'Laurent',
    prenom: 'Sophie',
    email: 'sophie.laurent@mairie-example.fr',
    telephone: '01.23.45.67.91',
    serviceId: '3',
    poste: 'Urbaniste',
    nombreStagiaires: 3
  },
  {
    id: '4',
    nom: 'Bernard',
    prenom: 'Lucas',
    email: 'lucas.bernard@mairie-example.fr',
    telephone: '01.23.45.67.93',
    serviceId: '1',
    poste: 'Assistant RH',
    nombreStagiaires: 1
  },
  {
    id: '5',
    nom: 'Moreau',
    prenom: 'Julie',
    email: 'julie.moreau@mairie-example.fr',
    telephone: '01.23.45.67.94',
    serviceId: '3',
    poste: 'Architecte',
    nombreStagiaires: 1
  }
];

export const mockStagiaires: Stagiaire[] = [
  {
    id: '1',
    nom: 'Durand',
    prenom: 'Alexandre',
    email: 'alexandre.durand@etudiant.fr',
    telephone: '06.12.34.56.78',
    serviceId: '1',
    tuteurId: '1',
    dateDebut: '2024-01-15',
    dateFin: '2024-07-15',
    statut: 'en_cours',
    niveau: 'Master 1',
    ecole: 'Université Paris Dauphine'
  },
  {
    id: '2',
    nom: 'Leroy',
    prenom: 'Camille',
    email: 'camille.leroy@etudiant.fr',
    telephone: '06.23.45.67.89',
    serviceId: '2',
    tuteurId: '2',
    dateDebut: '2024-02-01',
    dateFin: '2024-06-01',
    statut: 'termine',
    niveau: 'Master 2',
    ecole: 'Sciences Po Paris'
  },
  {
    id: '3',
    nom: 'Petit',
    prenom: 'Thomas',
    email: 'thomas.petit@etudiant.fr',
    telephone: '06.34.56.78.90',
    serviceId: '3',
    tuteurId: '3',
    dateDebut: '2024-03-01',
    dateFin: '2024-08-31',
    statut: 'en_cours',
    niveau: 'BTS',
    ecole: 'Lycée Jean Monnet'
  },
  {
    id: '4',
    nom: 'Rousseau',
    prenom: 'Emma',
    email: 'emma.rousseau@etudiant.fr',
    telephone: '06.45.67.89.01',
    serviceId: '3',
    tuteurId: '5',
    dateDebut: '2024-04-15',
    dateFin: '2024-10-15',
    statut: 'en_cours',
    niveau: 'Licence 3',
    ecole: 'Université Sorbonne'
  },
  {
    id: '5',
    nom: 'Garcia',
    prenom: 'Hugo',
    email: 'hugo.garcia@etudiant.fr',
    telephone: '06.56.78.90.12',
    serviceId: '1',
    tuteurId: '4',
    dateDebut: '2024-06-01',
    dateFin: '2024-08-31',
    statut: 'a_venir',
    niveau: 'Master 1',
    ecole: 'ESSEC Business School'
  },
  {
    id: '6',
    nom: 'Moreau',
    prenom: 'Léa',
    email: 'lea.moreau@etudiant.fr',
    telephone: '06.67.89.01.23',
    serviceId: '4',
    tuteurId: '1',
    dateDebut: '2024-01-01',
    dateFin: '2024-06-30',
    statut: 'termine',
    niveau: 'Master 2',
    ecole: 'HEC Paris'
  },
  {
    id: '7',
    nom: 'Simon',
    prenom: 'Nathan',
    email: 'nathan.simon@etudiant.fr',
    telephone: '06.78.90.12.34',
    serviceId: '2',
    tuteurId: '2',
    dateDebut: '2024-05-01',
    dateFin: '2024-07-31',
    statut: 'en_cours',
    niveau: 'Licence 2',
    ecole: 'Université Panthéon-Assas'
  },
  {
    id: '8',
    nom: 'David',
    prenom: 'Chloé',
    email: 'chloe.david@etudiant.fr',
    telephone: '06.89.01.23.45',
    serviceId: '3',
    tuteurId: '3',
    dateDebut: '2024-07-01',
    dateFin: '2024-12-31',
    statut: 'a_venir',
    niveau: 'DUT',
    ecole: 'IUT de Cachan'
  },
  {
    id: '9',
    nom: 'Roux',
    prenom: 'Maxime',
    email: 'maxime.roux@etudiant.fr',
    telephone: '06.90.12.34.56',
    serviceId: '3',
    tuteurId: '5',
    dateDebut: '2023-09-01',
    dateFin: '2024-02-29',
    statut: 'termine',
    niveau: 'Master 1',
    ecole: 'École Polytechnique'
  },
  {
    id: '10',
    nom: 'Vincent',
    prenom: 'Sarah',
    email: 'sarah.vincent@etudiant.fr',
    telephone: '06.01.23.45.67',
    serviceId: '1',
    tuteurId: '4',
    dateDebut: '2024-08-01',
    dateFin: '2024-12-15',
    statut: 'a_venir',
    niveau: 'Master 2',
    ecole: 'ESCP Europe'
  }
];

export const mockStats: DashboardStats = {
  totalStagiaires: 10,
  stagiaresActifs: 4,
  stagiaresTermines: 3,
  stagiaresAVenir: 3,
  totalServices: 4,
  totalTuteurs: 5
};