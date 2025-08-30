import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { StagiaireTable } from './StagiaireTable';
import { StagiaireFormModal } from './StagiaireFormModal';
import { useStagiaires, useServices, useTuteurs } from '@/hooks/useData';
import { Stagiaire } from '@/types';
import { toast } from '@/hooks/use-toast';

export function StagiairesPage() {
  const { stagiaires, loading: stagiaireLoading, addStagiaire, updateStagiaire, deleteStagiaire } = useStagiaires();
  const { services, loading: servicesLoading } = useServices();
  const { tuteurs, loading: tuteursLoading } = useTuteurs();
  const [showAddModal, setShowAddModal] = useState(false);

  const loading = stagiaireLoading || servicesLoading || tuteursLoading;

  const handleEdit = (stagiaire: Stagiaire) => {
    updateStagiaire(stagiaire.id, stagiaire);
    toast({
      title: 'Stagiaire modifié',
      description: `Les informations de ${stagiaire.prenom} ${stagiaire.nom} ont été mises à jour.`,
    });
  };

  const handleDelete = (id: string) => {
    const stagiaire = stagiaires.find(s => s.id === id);
    deleteStagiaire(id);
    toast({
      title: 'Stagiaire supprimé',
      description: stagiaire ? `${stagiaire.prenom} ${stagiaire.nom} a été supprimé.` : 'Le stagiaire a été supprimé.',
      variant: 'destructive',
    });
  };

  const handleAdd = (data: Omit<Stagiaire, 'id'>) => {
    const newStagiaire = addStagiaire(data);
    toast({
      title: 'Stagiaire ajouté',
      description: `${newStagiaire.prenom} ${newStagiaire.nom} a été ajouté avec succès.`,
    });
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="text-lg text-muted-foreground">Chargement des données...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Gestion des Stagiaires</h1>
          <p className="text-muted-foreground">
            Gérez tous les stagiaires de la mairie
          </p>
        </div>
        <Button onClick={() => setShowAddModal(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Ajouter un stagiaire
        </Button>
      </div>

      <StagiaireTable
        stagiaires={stagiaires}
        services={services}
        tuteurs={tuteurs}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <StagiaireFormModal
        services={services}
        tuteurs={tuteurs}
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSave={handleAdd}
      />
    </div>
  );
}