
import React, { useState } from 'react';
import { Match } from '../types';

interface MatchesListProps {
  matches: Match[];
  onSelectMatch: (match: Match) => void;
}

const MatchesList: React.FC<MatchesListProps> = ({ matches, onSelectMatch }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMatches = matches.filter(m => 
    m.profile.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-full bg-white flex flex-col">
      <div className="p-6 pb-4">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight mb-1">Messages</h1>
        <p className="text-slate-400 text-sm mb-6">Continue your meaningful conversations.</p>
        
        <div className="relative">
          <input 
            type="text"
            placeholder="Search matches..."
            className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <svg className="absolute left-4 top-3.5 text-slate-400" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-2">
        {matches.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4">
               <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
            </div>
            <p className="text-slate-500 font-medium">No matches yet. Keep exploring to find someone special.</p>
          </div>
        ) : filteredMatches.length === 0 ? (
          <div className="text-center py-10 text-slate-400 text-sm">No matches found for "{searchQuery}"</div>
        ) : (
          <div className="space-y-2">
            {filteredMatches.map(match => (
              <button 
                key={match.id} 
                onClick={() => onSelectMatch(match)}
                className="w-full flex items-center gap-4 p-3 rounded-2xl hover:bg-slate-50 transition-colors active:scale-[0.98]"
              >
                <div className="relative flex-shrink-0">
                  <img 
                    src={match.profile.photos[0]} 
                    alt={match.profile.name}
                    className="w-14 h-14 rounded-full object-cover shadow-sm"
                  />
                  {match.profile.isOnline && (
                    <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-white shadow-sm" />
                  )}
                </div>
                <div className="flex-1 text-left border-b border-slate-50 pb-3">
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="font-bold text-slate-800">{match.profile.name}</h3>
                    <span className="text-[10px] text-slate-400">
                      {match.profile.isOnline ? 'Active now' : (match.profile.lastActive || 'Recently')}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 truncate max-w-[180px]">
                    {match.profile.intent} Intent • Tap to chat
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MatchesList;
