import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus, Edit, Trash2, Mail, Phone, Building2, Users } from 'lucide-react';
import { useTuteurs, useServices } from '@/hooks/useData';
import { Tuteur } from '@/types';
import { TuteurFormModal } from './TuteurFormModal';
import { DeleteConfirmDialog } from '../ui/DeleteConfirmDialog';
import { toast } from '@/hooks/use-toast';

export function TuteursPage() {
  const { tuteurs, loading: tuteursLoading, addTuteur, updateTuteur, deleteTuteur } = useTuteurs();
  const { services, loading: servicesLoading } = useServices();
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingTuteur, setEditingTuteur] = useState<Tuteur | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loading = tuteursLoading || servicesLoading;

  const handleEdit = (tuteur: Tuteur) => {
    updateTuteur(tuteur.id, tuteur);
    setEditingTuteur(null);
    toast({
      title: 'Tuteur modifié',
      description: `Les informations de ${tuteur.prenom} ${tuteur.nom} ont été mises à jour.`,
    });
  };

  const handleDelete = (id: string) => {
    const tuteur = tuteurs.find(t => t.id === id);
    deleteTuteur(id);
    setDeletingId(null);
    toast({
      title: 'Tuteur supprimé',
      description: tuteur ? `${tuteur.prenom} ${tuteur.nom} a été supprimé.` : 'Le tuteur a été supprimé.',
      variant: 'destructive',
    });
  };

  const handleAdd = (data: Omit<Tuteur, 'id' | 'nombreStagiaires'>) => {
    const newTuteur = addTuteur(data);
    setShowAddModal(false);
    toast({
      title: 'Tuteur ajouté',
      description: `${newTuteur.prenom} ${newTuteur.nom} a été ajouté avec succès.`,
    });
  };

  const getServiceName = (serviceId: string) => {
    return services.find(s => s.id === serviceId)?.nom || 'Service inconnu';
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="text-lg text-muted-foreground">Chargement des tuteurs...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Gestion des Tuteurs</h1>
          <p className="text-muted-foreground">
            Gérez tous les tuteurs de stage de la mairie
          </p>
        </div>
        <Button onClick={() => setShowAddModal(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Ajouter un tuteur
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {tuteurs.map((tuteur) => (
          <Card key={tuteur.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl">
                  {tuteur.prenom} {tuteur.nom}
                </CardTitle>
                <Badge variant="secondary" className="flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  {tuteur.nombreStagiaires}
                </Badge>
              </div>
              <CardDescription>{tuteur.poste}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-sm">
                  <Building2 className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{getServiceName(tuteur.serviceId)}</span>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-sm">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{tuteur.email}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{tuteur.telephone}</span>
                  </div>
                </div>

                <div className="flex space-x-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setEditingTuteur(tuteur)}
                    className="flex-1"
                  >
                    <Edit className="mr-2 h-4 w-4" />
                    Modifier
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setDeletingId(tuteur.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <TuteurFormModal
        services={services}
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSave={handleAdd}
      />

      {editingTuteur && (
        <TuteurFormModal
          tuteur={editingTuteur}
          services={services}
          open={!!editingTuteur}
          onClose={() => setEditingTuteur(null)}
          onSave={handleEdit}
        />
      )}

      <DeleteConfirmDialog
        open={!!deletingId}
        onClose={() => setDeletingId(null)}
        onConfirm={() => deletingId && handleDelete(deletingId)}
        title="Supprimer le tuteur"
        description="Êtes-vous sûr de vouloir supprimer ce tuteur ? Les stagiaires affectés devront être réassignés."
      />
    </div>
  );
}