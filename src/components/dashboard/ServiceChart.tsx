import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { mockServices, mockStagiaires } from '@/data/mockData';

export function ServiceChart() {
  const serviceData = mockServices.map(service => {
    const stagiaireCount = mockStagiaires.filter(s => s.serviceId === service.id).length;
    return {
      name: service.nom,
      stagiaires: stagiaireCount,
      responsable: service.responsable,
    };
  });

  const pieData = serviceData.map((service, index) => ({
    name: service.name,
    value: service.stagiaires,
    color: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'][index % 4],
  }));

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Répartition par Service</CardTitle>
          <CardDescription>
            Distribution des stagiaires dans les différents services
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Stagiaires par Service</CardTitle>
          <CardDescription>
            Nombre de stagiaires affectés à chaque service
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={serviceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="name" 
                angle={-45}
                textAnchor="end"
                height={100}
                fontSize={12}
              />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="stagiaires" fill="#3B82F6" name="Nombre de stagiaires" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}