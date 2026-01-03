
import React, { useState } from 'react';
import { View, Profile, Match } from './types';
import { MOCK_PROFILES } from './constants';
import Discovery from './components/Discovery';
import MatchesList from './components/MatchesList';
import ChatRoom from './components/ChatRoom';
import UserProfile from './components/UserProfile';
import Filters from './components/Filters';
import Settings from './components/Settings';
import Navigation from './components/Navigation';
import Auth from './components/Auth';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState<View>('discovery');
  const [profiles, setProfiles] = useState<Profile[]>(MOCK_PROFILES);
  const [matches, setMatches] = useState<Match[]>([]);
  const [activeMatch, setActiveMatch] = useState<Match | null>(null);
  const [userProfile, setUserProfile] = useState<Profile>({
    id: 'user',
    name: 'Alex',
    age: 30,
    location: 'London',
    distance: 0,
    bio: 'Looking for a genuine connection and shared adventures. I love exploring hidden gems in the city and capturing moments through my lens.',
    interests: ['Travel', 'Photography', 'Cooking', 'Hiking', 'Jazz'],
    photos: [
      'https://picsum.photos/id/1/600/800',
      'https://picsum.photos/id/10/600/800',
      'https://picsum.photos/id/12/600/800',
      'https://picsum.photos/id/15/600/800',
      'https://picsum.photos/id/17/600/800'
    ],
    occupation: 'Creative Director',
    lookingFor: 'Partner in crime',
    intent: 'Serious'
  });

  const handleMatch = (profile: Profile) => {
    const newMatch: Match = {
      id: `m-${profile.id}`,
      profile,
      timestamp: Date.now(),
      unreadCount: 0
    };
    setMatches(prev => [newMatch, ...prev]);
  };

  const navigateToChat = (match: Match) => {
    setActiveMatch(match);
    setCurrentView('chat');
  };

  const handleUpdateProfile = (updatedProfile: Profile) => {
    setUserProfile(updatedProfile);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentView('discovery');
    setMatches([]); // Clear matches for prototype simulation
  };

  const renderContent = () => {
    if (!isAuthenticated) {
      return <Auth onSuccess={() => setIsAuthenticated(true)} />;
    }

    switch (currentView) {
      case 'discovery':
        return (
          <Discovery 
            profiles={profiles} 
            onMatch={handleMatch} 
            onOpenFilters={() => setCurrentView('filters')}
          />
        );
      case 'matches':
        return <MatchesList matches={matches} onSelectMatch={navigateToChat} />;
      case 'chat':
        return activeMatch ? (
          <ChatRoom 
            match={activeMatch} 
            userProfile={userProfile} 
            onBack={() => setCurrentView('matches')} 
          />
        ) : null;
      case 'profile':
        return (
          <UserProfile 
            user={userProfile} 
            onUpdate={handleUpdateProfile} 
            onNavigateToSettings={() => setCurrentView('settings')}
          />
        );
      case 'filters':
        return <Filters onBack={() => setCurrentView('discovery')} />;
      case 'settings':
        return (
          <Settings 
            onBack={() => setCurrentView('profile')} 
            onLogout={handleLogout} 
          />
        );
      default:
        return <Discovery profiles={profiles} onMatch={handleMatch} onOpenFilters={() => setCurrentView('filters')} />;
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-white overflow-hidden shadow-2xl border-x border-slate-100">
      <main className="flex-1 relative overflow-hidden bg-slate-50">
        {renderContent()}
      </main>
      
      {isAuthenticated && !['chat', 'filters', 'settings'].includes(currentView) && (
        <Navigation currentView={currentView} onViewChange={setCurrentView} />
      )}
    </div>
  );
};

export default App;
