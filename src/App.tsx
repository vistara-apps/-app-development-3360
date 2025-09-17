import React, { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Navbar } from './components/layout/Navbar';
import { Dashboard } from './components/pages/Dashboard';
import { Monitoring } from './components/pages/Monitoring';
import { Incidents } from './components/pages/Incidents';
import { Playbooks } from './components/pages/Playbooks';
import { Settings } from './components/pages/Settings';

export type PageType = 'dashboard' | 'monitoring' | 'incidents' | 'playbooks' | 'settings';

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'monitoring':
        return <Monitoring />;
      case 'incidents':
        return <Incidents />;
      case 'playbooks':
        return <Playbooks />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg flex">
      <Sidebar 
        collapsed={sidebarCollapsed}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />
      
      <div className={`flex-1 flex flex-col transition-all duration-200 ${
        sidebarCollapsed ? 'ml-16' : 'ml-64'
      }`}>
        <Navbar 
          onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
        
        <main className="flex-1 p-6 max-w-7xl mx-auto w-full">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

export default App;