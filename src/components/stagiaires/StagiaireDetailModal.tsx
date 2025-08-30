import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Calendar, Mail, Phone, Building2, UserCheck, GraduationCap, School } from 'lucide-react';
import { Stagiaire, Service, Tuteur } from '@/types';

interface StagiaireDetailModalProps {
  stagiaire: Stagiaire;
  services: Service[];
  tuteurs: Tuteur[];
  open: boolean;
  onClose: () => void;
}

const statusColors = {
  en_cours: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
  termine: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300',
  a_venir: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
};

const statusLabels = {
  en_cours: 'En cours',
  termine: 'Terminé',
  a_venir: 'À venir',
};

export function StagiaireDetailModal({ 
  stagiaire, 
  services, 
  tuteurs, 
  open, 
  onClose 
}: StagiaireDetailModalProps) {
  const service = services.find(s => s.id === stagiaire.serviceId);
  const tuteur = tuteurs.find(t => t.id === stagiaire.tuteurId);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Fiche Stagiaire</span>
            <Badge 
              variant="secondary"
              className={statusColors[stagiaire.statut]}
            >
              {statusLabels[stagiaire.statut]}
            </Badge>
          </DialogTitle>
          <DialogDescription>
            Informations détaillées du stagiaire
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-3">Informations Personnelles</h3>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium text-sm text-muted-foreground mb-1">Nom Complet</h4>
                    <p className="text-lg font-medium">{stagiaire.prenom} {stagiaire.nom}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{stagiaire.email}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{stagiaire.telephone}</span>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="text-lg font-semibold mb-3">Formation</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <School className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{stagiaire.ecole}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <GraduationCap className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{stagiaire.niveau}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-3">Affectation</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{service?.nom}</p>
                      <p className="text-sm text-muted-foreground">{service?.responsable}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <UserCheck className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{tuteur?.prenom} {tuteur?.nom}</p>
                      <p className="text-sm text-muted-foreground">{tuteur?.poste}</p>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="text-lg font-semibold mb-3">Période de Stage</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">
                        Du {new Date(stagiaire.dateDebut).toLocaleDateString('fr-FR')}
                      </p>
                      <p className="text-sm font-medium">
                        Au {new Date(stagiaire.dateFin).toLocaleDateString('fr-FR')}
                      </p>
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Durée : {Math.ceil((new Date(stagiaire.dateFin).getTime() - new Date(stagiaire.dateDebut).getTime()) / (1000 * 60 * 60 * 24 * 7))} semaines
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}