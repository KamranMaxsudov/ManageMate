import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Overview } from './components/Overview';
import { Board } from './components/Board';

export default function App() {
  const [currentView, setCurrentView] = useState<'overview' | 'board'>('overview');

  return (
    <div className="flex h-screen bg-white font-sans text-gray-900 overflow-hidden">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      <div className="flex-1 flex flex-col min-w-0 bg-white">
        <Header 
          title={currentView === 'overview' ? 'Overview' : 'Kanban Board'} 
          subtitle={currentView === 'overview' ? 'Monitor all of your projects and tasks here' : undefined} 
        />
        <main className="flex-1 overflow-y-auto bg-gray-50/30">
          {currentView === 'overview' ? <Overview /> : <Board />}
        </main>
      </div>
    </div>
  );
}
