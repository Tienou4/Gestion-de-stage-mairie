import { useState, useEffect } from 'react';
import { Stagiaire, Service, Tuteur, DashboardStats } from '@/types';
import { mockStagiaires, mockServices, mockTuteurs, mockStats } from '@/data/mockData';

export function useStagiaires() {
  const [stagiaires, setStagiaires] = useState<Stagiaire[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setStagiaires(mockStagiaires);
      setLoading(false);
    }, 500);
  }, []);

  const addStagiaire = (stagiaire: Omit<Stagiaire, 'id'>) => {
    const newStagiaire: Stagiaire = {
      ...stagiaire,
      id: Date.now().toString(),
    };
    setStagiaires(prev => [...prev, newStagiaire]);
    return newStagiaire;
  };

  const updateStagiaire = (id: string, updates: Partial<Stagiaire>) => {
    setStagiaires(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const deleteStagiaire = (id: string) => {
    setStagiaires(prev => prev.filter(s => s.id !== id));
  };

  return {
    stagiaires,
    loading,
    addStagiaire,
    updateStagiaire,
    deleteStagiaire,
  };
}

export function useServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setServices(mockServices);
      setLoading(false);
    }, 300);
  }, []);

  const addService = (service: Omit<Service, 'id' | 'nombreStagiaires'>) => {
    const newService: Service = {
      ...service,
      id: Date.now().toString(),
      nombreStagiaires: 0,
    };
    setServices(prev => [...prev, newService]);
    return newService;
  };

  const updateService = (id: string, updates: Partial<Service>) => {
    setServices(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const deleteService = (id: string) => {
    setServices(prev => prev.filter(s => s.id !== id));
  };

  return {
    services,
    loading,
    addService,
    updateService,
    deleteService,
  };
}

export function useTuteurs() {
  const [tuteurs, setTuteurs] = useState<Tuteur[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setTuteurs(mockTuteurs);
      setLoading(false);
    }, 400);
  }, []);

  const addTuteur = (tuteur: Omit<Tuteur, 'id' | 'nombreStagiaires'>) => {
    const newTuteur: Tuteur = {
      ...tuteur,
      id: Date.now().toString(),
      nombreStagiaires: 0,
    };
    setTuteurs(prev => [...prev, newTuteur]);
    return newTuteur;
  };

  const updateTuteur = (id: string, updates: Partial<Tuteur>) => {
    setTuteurs(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  };

  const deleteTuteur = (id: string) => {
    setTuteurs(prev => prev.filter(t => t.id !== id));
  };

  return {
    tuteurs,
    loading,
    addTuteur,
    updateTuteur,
    deleteTuteur,
  };
}

export function useDashboardStats() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setStats(mockStats);
      setLoading(false);
    }, 200);
  }, []);

  return { stats, loading };
}