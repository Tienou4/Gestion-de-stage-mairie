import React from 'react';
import { StatsCard } from './StatsCard';
import { ServiceChart } from './ServiceChart';
import { useDashboardStats } from '@/hooks/useData';
import { Users, UserCheck, Building2, Clock, TrendingUp, Calendar } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export function Dashboard() {
  const { stats, loading } = useDashboardStats();

  if (loading || !stats) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="text-lg text-muted-foreground">Chargement des statistiques...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Tableau de bord</h1>
        <p className="text-muted-foreground">
          Vue d'ensemble de la gestion des stagiaires
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Stagiaires"
          value={stats.totalStagiaires}
          description="Stagiaires enregistrés"
          icon={Users}
          trend={{ value: 12, isPositive: true }}
        />
        <StatsCard
          title="Stagiaires Actifs"
          value={stats.stagiaresActifs}
          description="En cours de stage"
          icon={Clock}
          trend={{ value: 8, isPositive: true }}
        />
        <StatsCard
          title="Services"
          value={stats.totalServices}
          description="Services municipaux"
          icon={Building2}
        />
        <StatsCard
          title="Tuteurs"
          value={stats.totalTuteurs}
          description="Tuteurs disponibles"
          icon={UserCheck}
        />
      </div>

      <ServiceChart />

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Évolution Mensuelle
            </CardTitle>
            <CardDescription>
              Statistiques des nouveaux stagiaires ce mois
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Nouveaux stagiaires</span>
                <Badge variant="secondary">+3</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Stages terminés</span>
                <Badge variant="outline">2</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Taux de satisfaction</span>
                <Badge variant="default">95%</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Prochains Événements
            </CardTitle>
            <CardDescription>
              Stages à venir et échéances importantes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Début stage Hugo Garcia</p>
                  <p className="text-xs text-muted-foreground">01 Juin 2024</p>
                </div>
                <Badge variant="secondary">À venir</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Fin stage Nathan Simon</p>
                  <p className="text-xs text-muted-foreground">31 Juillet 2024</p>
                </div>
                <Badge variant="destructive">Urgent</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Évaluation mi-parcours</p>
                  <p className="text-xs text-muted-foreground">15 Juin 2024</p>
                </div>
                <Badge variant="outline">Planifié</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}