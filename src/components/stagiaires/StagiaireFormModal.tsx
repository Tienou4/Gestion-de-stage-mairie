import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Stagiaire, Service, Tuteur } from '@/types';

const formSchema = z.object({
  nom: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  prenom: z.string().min(2, 'Le prénom doit contenir au moins 2 caractères'),
  email: z.string().email('Email invalide'),
  telephone: z.string().min(10, 'Numéro de téléphone invalide'),
  serviceId: z.string().min(1, 'Veuillez sélectionner un service'),
  tuteurId: z.string().min(1, 'Veuillez sélectionner un tuteur'),
  dateDebut: z.string(),
  dateFin: z.string(),
  statut: z.enum(['en_cours', 'termine', 'a_venir']),
  niveau: z.string().min(2, 'Veuillez indiquer le niveau d\'études'),
  ecole: z.string().min(2, 'Veuillez indiquer l\'école'),
});

type FormData = z.infer<typeof formSchema>;

interface StagiaireFormModalProps {
  stagiaire?: Stagiaire;
  services: Service[];
  tuteurs: Tuteur[];
  open: boolean;
  onClose: () => void;
  onSave: (data: Stagiaire | Omit<Stagiaire, 'id'>) => void;
}

export function StagiaireFormModal({
  stagiaire,
  services,
  tuteurs,
  open,
  onClose,
  onSave,
}: StagiaireFormModalProps) {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: stagiaire ? {
      nom: stagiaire.nom,
      prenom: stagiaire.prenom,
      email: stagiaire.email,
      telephone: stagiaire.telephone,
      serviceId: stagiaire.serviceId,
      tuteurId: stagiaire.tuteurId,
      dateDebut: stagiaire.dateDebut,
      dateFin: stagiaire.dateFin,
      statut: stagiaire.statut,
      niveau: stagiaire.niveau,
      ecole: stagiaire.ecole,
    } : {
      nom: '',
      prenom: '',
      email: '',
      telephone: '',
      serviceId: '',
      tuteurId: '',
      dateDebut: '',
      dateFin: '',
      statut: 'a_venir' as const,
      niveau: '',
      ecole: '',
    },
  });

  const onSubmit = (data: FormData) => {
    if (stagiaire) {
      onSave({ ...stagiaire, ...data });
    } else {
      onSave(data);
    }
    onClose();
    form.reset();
  };

  const filteredTuteurs = tuteurs.filter(t => 
    form.watch('serviceId') ? t.serviceId === form.watch('serviceId') : true
  );

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {stagiaire ? 'Modifier le stagiaire' : 'Ajouter un stagiaire'}
          </DialogTitle>
          <DialogDescription>
            Remplissez les informations du stagiaire
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="prenom"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Prénom</FormLabel>
                    <FormControl>
                      <Input placeholder="Prénom" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="nom"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nom</FormLabel>
                    <FormControl>
                      <Input placeholder="Nom" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="email@exemple.fr" type="email" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="telephone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Téléphone</FormLabel>
                    <FormControl>
                      <Input placeholder="06.12.34.56.78" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="ecole"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>École</FormLabel>
                    <FormControl>
                      <Input placeholder="Nom de l'établissement" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="niveau"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Niveau d'études</FormLabel>
                    <FormControl>
                      <Input placeholder="Master 1, Licence 3..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="serviceId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Service d'affectation</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner un service" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {services.map(service => (
                          <SelectItem key={service.id} value={service.id}>
                            {service.nom}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="tuteurId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tuteur</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner un tuteur" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {filteredTuteurs.map(tuteur => (
                          <SelectItem key={tuteur.id} value={tuteur.id}>
                            {tuteur.prenom} {tuteur.nom} - {tuteur.poste}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <FormField
                control={form.control}
                name="dateDebut"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Date de début</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="dateFin"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Date de fin</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="statut"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Statut</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="a_venir">À venir</SelectItem>
                        <SelectItem value="en_cours">En cours</SelectItem>
                        <SelectItem value="termine">Terminé</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={onClose}>
                Annuler
              </Button>
              <Button type="submit">
                {stagiaire ? 'Modifier' : 'Ajouter'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}