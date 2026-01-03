
import React from 'react';
import { View } from '../types';

interface NavigationProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, onViewChange }) => {
  const tabs = [
    { id: 'discovery', label: 'Explore', icon: 'Explore' },
    { id: 'matches', label: 'Matches', icon: 'Heart' },
    { id: 'profile', label: 'Profile', icon: 'User' },
  ];

  return (
    <nav className="h-16 bg-white border-t border-slate-100 flex items-center justify-around px-4">
      <button 
        onClick={() => onViewChange('discovery')}
        className={`flex flex-col items-center gap-1 transition-colors ${currentView === 'discovery' ? 'text-indigo-600' : 'text-slate-400'}`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m16 10-4 4-4-4"/></svg>
        <span className="text-[10px] font-medium">Explore</span>
      </button>

      <button 
        onClick={() => onViewChange('matches')}
        className={`flex flex-col items-center gap-1 transition-colors ${currentView === 'matches' ? 'text-indigo-600' : 'text-slate-400'}`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
        <span className="text-[10px] font-medium">Matches</span>
      </button>

      <button 
        onClick={() => onViewChange('profile')}
        className={`flex flex-col items-center gap-1 transition-colors ${currentView === 'profile' ? 'text-indigo-600' : 'text-slate-400'}`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        <span className="text-[10px] font-medium">Profile</span>
      </button>
    </nav>
  );
};

export default Navigation;
