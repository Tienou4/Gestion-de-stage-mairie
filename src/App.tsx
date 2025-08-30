import React, { useState } from 'react';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { Sidebar } from '@/components/layout/Sidebar';
import { Dashboard } from '@/components/dashboard/Dashboard';
import { StagiairesPage } from '@/components/stagiaires/StagiairesPage';
import { ServicesPage } from '@/components/services/ServicesPage';
import { TuteursPage } from '@/components/tuteurs/TuteursPage';
import { Toaster } from '@/components/ui/sonner';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'stagiaires':
        return <StagiairesPage />;
      case 'services':
        return <ServicesPage />;
      case 'tuteurs':
        return <TuteursPage />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <ThemeProvider defaultTheme="light" storageKey="mairie-theme">
      <div className="flex h-screen bg-background">
        <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
        <main className="flex-1 overflow-auto">
          <div className="container mx-auto p-6">
            {renderPage()}
          </div>
        </main>
      </div>
      <Toaster />
    </ThemeProvider>
  );
}

export default App;