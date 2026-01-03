
export interface Profile {
  id: string;
  name: string;
  age: number;
  location: string;
  distance: number;
  bio: string;
  interests: string[];
  photos: string[];
  occupation: string;
  lookingFor: string;
  intent: 'Serious' | 'Marriage' | 'Long-term';
  lastActive?: string;
  isOnline?: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: number;
}

export interface Match {
  id: string;
  profile: Profile;
  lastMessage?: string;
  timestamp: number;
  unreadCount: number;
}

export type View = 'discovery' | 'matches' | 'chat' | 'profile' | 'filters' | 'settings';
