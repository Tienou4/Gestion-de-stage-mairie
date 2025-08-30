import React, { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Eye, Edit, Trash2, Search, Filter } from 'lucide-react';
import { Stagiaire, Service, Tuteur } from '@/types';
import { StagiaireDetailModal } from './StagiaireDetailModal';
import { StagiaireFormModal } from './StagiaireFormModal';
import { DeleteConfirmDialog } from '../ui/DeleteConfirmDialog';

interface StagiaireTableProps {
  stagiaires: Stagiaire[];
  services: Service[];
  tuteurs: Tuteur[];
  onEdit: (stagiaire: Stagiaire) => void;
  onDelete: (id: string) => void;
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

export function StagiaireTable({ stagiaires, services, tuteurs, onEdit, onDelete }: StagiaireTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [serviceFilter, setServiceFilter] = useState<string>('all');
  const [selectedStagiaire, setSelectedStagiaire] = useState<Stagiaire | null>(null);
  const [editingStagiaire, setEditingStagiaire] = useState<Stagiaire | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const filteredStagiaires = stagiaires.filter(stagiaire => {
    const matchesSearch = 
      stagiaire.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      stagiaire.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      stagiaire.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || stagiaire.statut === statusFilter;
    const matchesService = serviceFilter === 'all' || stagiaire.serviceId === serviceFilter;
    
    return matchesSearch && matchesStatus && matchesService;
  });

  const getServiceName = (serviceId: string) => {
    return services.find(s => s.id === serviceId)?.nom || 'Service inconnu';
  };

  const getTuteurName = (tuteurId: string) => {
    const tuteur = tuteurs.find(t => t.id === tuteurId);
    return tuteur ? `${tuteur.prenom} ${tuteur.nom}` : 'Tuteur inconnu';
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Recherche et Filtres
          </CardTitle>
          <CardDescription>
            Filtrez et recherchez parmi tous les stagiaires
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col space-y-4 md:flex-row md:space-x-4 md:space-y-0">
            <div className="flex-1">
              <Input
                placeholder="Rechercher par nom, prénom ou email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                <SelectItem value="en_cours">En cours</SelectItem>
                <SelectItem value="termine">Terminé</SelectItem>
                <SelectItem value="a_venir">À venir</SelectItem>
              </SelectContent>
            </Select>
            <Select value={serviceFilter} onValueChange={setServiceFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Service" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les services</SelectItem>
                {services.map(service => (
                  <SelectItem key={service.id} value={service.id}>
                    {service.nom}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Liste des Stagiaires</CardTitle>
          <CardDescription>
            {filteredStagiaires.length} stagiaire{filteredStagiaires.length !== 1 ? 's' : ''} trouvé{filteredStagiaires.length !== 1 ? 's' : ''}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nom Prénom</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Service</TableHead>
                <TableHead>Tuteur</TableHead>
                <TableHead>Période</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStagiaires.map((stagiaire) => (
                <TableRow key={stagiaire.id} className="hover:bg-muted/50">
                  <TableCell className="font-medium">
                    {stagiaire.prenom} {stagiaire.nom}
                  </TableCell>
                  <TableCell>{stagiaire.email}</TableCell>
                  <TableCell>{getServiceName(stagiaire.serviceId)}</TableCell>
                  <TableCell>{getTuteurName(stagiaire.tuteurId)}</TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>Du {new Date(stagiaire.dateDebut).toLocaleDateString()}</div>
                      <div className="text-muted-foreground">
                        Au {new Date(stagiaire.dateFin).toLocaleDateString()}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant="secondary"
                      className={statusColors[stagiaire.statut]}
                    >
                      {statusLabels[stagiaire.statut]}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedStagiaire(stagiaire)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setEditingStagiaire(stagiaire)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setDeletingId(stagiaire.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {selectedStagiaire && (
        <StagiaireDetailModal
          stagiaire={selectedStagiaire}
          services={services}
          tuteurs={tuteurs}
          open={!!selectedStagiaire}
          onClose={() => setSelectedStagiaire(null)}
        />
      )}

      {editingStagiaire && (
        <StagiaireFormModal
          stagiaire={editingStagiaire}
          services={services}
          tuteurs={tuteurs}
          open={!!editingStagiaire}
          onClose={() => setEditingStagiaire(null)}
          onSave={onEdit}
        />
      )}

      <DeleteConfirmDialog
        open={!!deletingId}
        onClose={() => setDeletingId(null)}
        onConfirm={() => {
          if (deletingId) {
            onDelete(deletingId);
            setDeletingId(null);
          }
        }}
        title="Supprimer le stagiaire"
        description="Êtes-vous sûr de vouloir supprimer ce stagiaire ? Cette action est irréversible."
      />
    </div>
  );
}