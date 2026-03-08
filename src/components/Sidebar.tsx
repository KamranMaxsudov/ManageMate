import React from 'react';
import { LayoutDashboard, CheckSquare, Clock, Calendar, Users, Settings, HelpCircle, LogOut, Plus, FolderKanban } from 'lucide-react';
import { cn } from '../lib/utils';
import { PROJECTS } from '../data/mockData';

interface SidebarProps {
  currentView: 'overview' | 'board';
  setCurrentView: (view: 'overview' | 'board') => void;
}

export function Sidebar({ currentView, setCurrentView }: SidebarProps) {
  return (
    <aside className="w-64 bg-white border-r border-gray-100 flex flex-col h-screen overflow-y-auto">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
          M
        </div>
        <span className="font-bold text-xl text-gray-900">ManageMate</span>
      </div>

      <div className="px-4 py-2">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100 mb-6">
          <img src="https://i.pravatar.cc/150?u=u1" alt="User" className="w-10 h-10 rounded-full" />
          <div>
            <p className="text-sm font-semibold text-gray-900">Devin</p>
            <p className="text-xs text-gray-500">devin@managemate.com</p>
          </div>
        </div>

        <nav className="space-y-1 mb-8">
          <button
            onClick={() => setCurrentView('overview')}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors",
              currentView === 'overview' ? "bg-blue-50 text-blue-600" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            )}
          >
            <LayoutDashboard className="w-5 h-5" />
            Overview
          </button>
          <button
            onClick={() => setCurrentView('board')}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors",
              currentView === 'board' ? "bg-blue-50 text-blue-600" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            )}
          >
            <FolderKanban className="w-5 h-5" />
            Kanban Board
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors">
            <CheckSquare className="w-5 h-5" />
            All Tasks
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors">
            <Clock className="w-5 h-5" />
            Time Sheet
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors">
            <Calendar className="w-5 h-5" />
            Calendar
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors">
            <Users className="w-5 h-5" />
            Members
          </button>
        </nav>
      </div>

      <div className="mt-auto p-4 border-t border-gray-100">
        <nav className="space-y-1">
          <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
            <Settings className="w-5 h-5" />
            Settings
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
            <HelpCircle className="w-5 h-5" />
            Help Center
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors mt-2">
            <LogOut className="w-5 h-5" />
            Log Out
          </button>
        </nav>
      </div>
    </aside>
  );
}
