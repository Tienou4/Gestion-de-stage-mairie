import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus, Edit, Trash2, Mail, Phone, Users } from 'lucide-react';
import { useServices } from '@/hooks/useData';
import { Service } from '@/types';
import { ServiceFormModal } from './ServiceFormModal';
import { DeleteConfirmDialog } from '../ui/DeleteConfirmDialog';
import { toast } from '@/hooks/use-toast';

export function ServicesPage() {
  const { services, loading, addService, updateService, deleteService } = useServices();
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleEdit = (service: Service) => {
    updateService(service.id, service);
    setEditingService(null);
    toast({
      title: 'Service modifié',
      description: `Le service ${service.nom} a été mis à jour.`,
    });
  };

  const handleDelete = (id: string) => {
    const service = services.find(s => s.id === id);
    deleteService(id);
    setDeletingId(null);
    toast({
      title: 'Service supprimé',
      description: service ? `Le service ${service.nom} a été supprimé.` : 'Le service a été supprimé.',
      variant: 'destructive',
    });
  };

  const handleAdd = (data: Omit<Service, 'id' | 'nombreStagiaires'>) => {
    addService(data);
    setShowAddModal(false);
    toast({
      title: 'Service ajouté',
      description: `Le service ${data.nom} a été créé avec succès.`,
    });
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="text-lg text-muted-foreground">Chargement des services...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Services Municipaux</h1>
          <p className="text-muted-foreground">
            Gérez les services et départements de la mairie
          </p>
        </div>
        <Button onClick={() => setShowAddModal(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Ajouter un service
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <Card key={service.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl">{service.nom}</CardTitle>
                <Badge variant="secondary" className="flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  {service.nombreStagiaires}
                </Badge>
              </div>
              <CardDescription className="line-clamp-2">
                {service.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground mb-1">Responsable</h4>
                  <p className="font-medium">{service.responsable}</p>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-sm">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{service.email}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{service.telephone}</span>
                  </div>
                </div>

                <div className="flex space-x-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setEditingService(service)}
                    className="flex-1"
                  >
                    <Edit className="mr-2 h-4 w-4" />
                    Modifier
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setDeletingId(service.id)}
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

      <ServiceFormModal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSave={handleAdd}
      />

      {editingService && (
        <ServiceFormModal
          service={editingService}
          open={!!editingService}
          onClose={() => setEditingService(null)}
          onSave={handleEdit}
        />
      )}

      <DeleteConfirmDialog
        open={!!deletingId}
        onClose={() => setDeletingId(null)}
        onConfirm={() => deletingId && handleDelete(deletingId)}
        title="Supprimer le service"
        description="Êtes-vous sûr de vouloir supprimer ce service ? Les stagiaires affectés devront être réassignés."
      />
    </div>
  );
}