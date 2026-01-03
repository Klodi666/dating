
import React, { useState, useMemo } from 'react';
import { Profile } from '../types';
import ProfileDetail from './ProfileDetail';

interface DiscoveryProps {
  profiles: Profile[];
  onMatch: (profile: Profile) => void;
  onOpenFilters: () => void;
}

const Discovery: React.FC<DiscoveryProps> = ({ profiles, onMatch, onOpenFilters }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [swiping, setSwiping] = useState<'left' | 'right' | 'top' | null>(null);
  const [mode, setMode] = useState<'swipe' | 'search'>('swipe');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null);

  const currentProfile = profiles[currentIndex];

  const filteredProfiles = useMemo(() => {
    if (!searchQuery.trim()) return profiles;
    const query = searchQuery.toLowerCase();
    return profiles.filter(p => 
      p.name.toLowerCase().includes(query) || 
      p.occupation.toLowerCase().includes(query) ||
      p.interests.some(i => i.toLowerCase().includes(query))
    );
  }, [profiles, searchQuery]);

  const handleAction = (direction: 'left' | 'right' | 'top') => {
    setSwiping(direction);
    setTimeout(() => {
      if (direction === 'right' || direction === 'top') {
        onMatch(currentProfile);
      }
      setSwiping(null);
      setCurrentIndex((prev) => (prev + 1) % profiles.length);
    }, 300);
  };

  const renderSwipeMode = () => {
    if (!currentProfile) return <div className="p-8 text-center mt-20 text-slate-400">No more profiles found.</div>;
    
    return (
      <div className="flex-1 flex flex-col">
        <div className="flex-1 relative">
          <div 
            onClick={() => setSelectedProfile(currentProfile)}
            className={`absolute inset-0 bg-white rounded-[32px] overflow-hidden shadow-xl transition-all duration-300 transform cursor-pointer
              ${swiping === 'left' ? '-translate-x-full -rotate-12 opacity-0' : ''}
              ${swiping === 'right' ? 'translate-x-full rotate-12 opacity-0' : ''}
              ${swiping === 'top' ? '-translate-y-full opacity-0 scale-90' : ''}
            `}
          >
            <div className="h-[75%] relative">
              <img 
                src={currentProfile.photos[0]} 
                alt={currentProfile.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              {/* Status Badge */}
              <div className="absolute top-6 left-6">
                <div className={`px-3 py-1.5 rounded-full flex items-center gap-2 backdrop-blur-md border ${currentProfile.isOnline ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-50' : 'bg-white/10 border-white/20 text-white/90'}`}>
                  <div className={`w-1.5 h-1.5 rounded-full ${currentProfile.isOnline ? 'bg-emerald-400 animate-pulse' : 'bg-slate-300'}`} />
                  <span className="text-[10px] font-bold uppercase tracking-wider">
                    {currentProfile.isOnline ? 'Online now' : currentProfile.lastActive}
                  </span>
                </div>
              </div>

              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="text-2xl font-bold">{currentProfile.name}, {currentProfile.age}</h2>
                </div>
                <p className="text-sm text-white/90 flex items-center gap-1">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                  {currentProfile.location} • {currentProfile.distance} km away
                </p>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-3">
                {currentProfile.interests.slice(0, 3).map(interest => (
                  <span key={interest} className="px-3 py-1 bg-slate-50 text-slate-600 rounded-full text-xs font-medium border border-slate-100">
                    {interest}
                  </span>
                ))}
              </div>
              <p className="text-slate-600 text-sm line-clamp-2 italic">"{currentProfile.bio}"</p>
            </div>
          </div>
        </div>

        <div className="flex justify-center items-center gap-6 py-6">
          <button onClick={() => handleAction('left')} className="w-14 h-14 bg-white rounded-full shadow-lg flex items-center justify-center text-rose-500 hover:bg-rose-50 transition-colors border border-slate-100">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
          <button onClick={() => handleAction('top')} className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-amber-500 hover:bg-amber-50 transition-colors border border-slate-100">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          </button>
          <button onClick={() => handleAction('right')} className="w-14 h-14 bg-white rounded-full shadow-lg flex items-center justify-center text-emerald-500 hover:bg-emerald-50 transition-colors border border-slate-100">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
          </button>
        </div>
      </div>
    );
  };

  const renderSearchMode = () => {
    return (
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="px-2 mb-4">
          <div className="relative">
            <input 
              type="text"
              placeholder="Search by name or interest..."
              className="w-full bg-white border border-slate-100 rounded-2xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 transition-all shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <svg className="absolute left-4 top-3.5 text-slate-400" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto hide-scrollbar pb-6">
          {filteredProfiles.length === 0 ? (
            <div className="text-center py-20 text-slate-400">No profiles match your search.</div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {filteredProfiles.map(profile => (
                <div 
                  key={profile.id} 
                  onClick={() => setSelectedProfile(profile)}
                  className="bg-white rounded-[24px] overflow-hidden shadow-sm border border-slate-100 group cursor-pointer active:scale-[0.98] transition-transform"
                >
                  <div className="relative aspect-[3/4]">
                    <img src={profile.photos[0]} alt={profile.name} className="w-full h-full object-cover" />
                    
                    {/* Tiny Status Indicator */}
                    <div className="absolute top-2 left-2">
                       <div className={`px-2 py-0.5 rounded-full flex items-center gap-1 backdrop-blur-md ${profile.isOnline ? 'bg-emerald-500/40' : 'bg-black/20'}`}>
                         <div className={`w-1 h-1 rounded-full ${profile.isOnline ? 'bg-emerald-300' : 'bg-slate-300'}`} />
                         <span className="text-[8px] font-bold text-white uppercase">{profile.isOnline ? 'Online' : (profile.lastActive || 'Away')}</span>
                       </div>
                    </div>

                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onMatch(profile);
                      }}
                      className="absolute bottom-3 right-3 w-8 h-8 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-indigo-600 shadow-lg scale-0 group-hover:scale-100 transition-transform duration-200"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
                    </button>
                  </div>
                  <div className="p-3">
                    <h3 className="font-bold text-slate-800 text-sm">{profile.name}, {profile.age}</h3>
                    <p className="text-[10px] text-slate-400 truncate">{profile.occupation}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 p-4">
      {/* Detail Modal Overlay */}
      {selectedProfile && (
        <ProfileDetail 
          profile={selectedProfile} 
          onBack={() => setSelectedProfile(null)}
          onLike={() => onMatch(selectedProfile)}
        />
      )}

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex bg-white p-1 rounded-2xl shadow-sm border border-slate-100">
          <button 
            onClick={() => setMode('swipe')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${mode === 'swipe' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400'}`}
          >
            Explore
          </button>
          <button 
            onClick={() => setMode('search')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${mode === 'search' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400'}`}
          >
            Search
          </button>
        </div>
        <button 
          onClick={onOpenFilters}
          className="p-3 bg-white rounded-2xl shadow-sm text-slate-600 hover:text-indigo-600 transition-colors border border-slate-100"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="2" y1="14" x2="6" y2="14"/><line x1="10" y1="8" x2="14" y2="8"/><line x1="18" y1="16" x2="22" y2="16"/></svg>
        </button>
      </div>

      {mode === 'swipe' ? renderSwipeMode() : renderSearchMode()}
    </div>
  );
};

export default Discovery;
