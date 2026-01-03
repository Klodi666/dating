
import { Profile } from './types';

export const MOCK_PROFILES: Profile[] = [
  {
    id: '1',
    name: 'Elena',
    age: 28,
    location: 'London',
    distance: 3,
    bio: 'Architect passionate about sustainable design.\n\nSlow weekends involve exploring hidden art galleries and sharing deep conversations over coffee. Seeking something genuine.',
    interests: ['Architecture', 'Art', 'Hiking', 'Cooking'],
    photos: [
      'https://picsum.photos/id/1027/600/800', 
      'https://picsum.photos/id/64/600/800',
      'https://picsum.photos/id/100/600/800',
      'https://picsum.photos/id/101/600/800',
      'https://picsum.photos/id/102/600/800'
    ],
    occupation: 'Senior Architect',
    lookingFor: 'Long-term partnership',
    intent: 'Serious',
    isOnline: true,
    lastActive: 'Now'
  },
  {
    id: '2',
    name: 'Marcus',
    age: 31,
    location: 'Cambridge',
    distance: 12,
    bio: 'Software engineer by day, amateur pianist by night.\n\nI value:\n- Honesty\n- Kindness\n- Dry humor\n\nLet’s build something real.',
    interests: ['Piano', 'Coding', 'Travel', 'Philosophy'],
    photos: [
      'https://picsum.photos/id/1005/600/800', 
      'https://picsum.photos/id/91/600/800',
      'https://picsum.photos/id/103/600/800',
      'https://picsum.photos/id/104/600/800',
      'https://picsum.photos/id/106/600/800'
    ],
    occupation: 'Lead Dev',
    lookingFor: 'Life partner',
    intent: 'Marriage',
    isOnline: false,
    lastActive: '2h ago'
  },
  {
    id: '3',
    name: 'Sophia',
    age: 26,
    location: 'Bristol',
    distance: 8,
    bio: 'Environmental scientist.\nI love morning runs and volunteering at local shelters.\n\nSeeking a partner who cares about the world as much as I do.',
    interests: ['Nature', 'Running', 'Reading', 'Community'],
    photos: [
      'https://picsum.photos/id/1011/600/800', 
      'https://picsum.photos/id/129/600/800',
      'https://picsum.photos/id/107/600/800',
      'https://picsum.photos/id/108/600/800',
      'https://picsum.photos/id/109/600/800'
    ],
    occupation: 'Researcher',
    lookingFor: 'Deep connection',
    intent: 'Serious',
    isOnline: true,
    lastActive: 'Now'
  }
];

export const INTERESTS_LIST = [
  'Architecture', 'Art', 'Hiking', 'Cooking', 'Piano', 'Coding', 'Travel', 
  'Philosophy', 'Nature', 'Running', 'Reading', 'Community', 'Gastronomy', 
  'Wine', 'Movies', 'History', 'Yoga', 'Photography', 'Music', 'Gardening'
];
