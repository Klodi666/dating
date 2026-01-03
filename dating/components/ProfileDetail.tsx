
import React, { useState } from 'react';
import { Profile } from '../types';

interface ProfileDetailProps {
  profile: Profile;
  onBack: () => void;
  onLike?: () => void;
  onDislike?: () => void;
}

const ProfileDetail: React.FC<ProfileDetailProps> = ({ profile, onBack, onLike, onDislike }) => {
  const [photoIndex, setPhotoIndex] = useState(0);

  const nextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPhotoIndex((prev) => (prev + 1) % profile.photos.length);
  };

  const prevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPhotoIndex((prev) => (prev - 1 + profile.photos.length) % profile.photos.length);
  };

  return (
    <div className="absolute inset-0 z-50 bg-white overflow-y-auto hide-scrollbar flex flex-col">
      {/* Hero Section / Gallery */}
      <div className="relative h-[65vh] flex-shrink-0 bg-slate-900 group">
        <img 
          src={profile.photos[photoIndex]} 
          alt={`${profile.name} - Photo ${photoIndex + 1}`}
          className="w-full h-full object-cover transition-opacity duration-300"
        />
        
        {/* Photo Navigation Indicators */}
        <div className="absolute top-4 left-6 right-6 flex gap-1.5 z-20">
          {profile.photos.map((_, i) => (
            <div 
              key={i} 
              className={`h-1 flex-1 rounded-full transition-all duration-300 ${i === photoIndex ? 'bg-white' : 'bg-white/30'}`}
            />
          ))}
        </div>

        {/* Click Zones for Navigation */}
        <div className="absolute inset-0 flex z-10">
          <div onClick={prevPhoto} className="flex-1 cursor-pointer" />
          <div onClick={nextPhoto} className="flex-1 cursor-pointer" />
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
        
        <button 
          onClick={onBack}
          className="absolute top-10 left-6 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30 active:scale-90 transition-transform z-20"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>

        <div className="absolute bottom-8 left-8 right-8 text-white z-20">
          <div className="flex items-center gap-2 mb-2">
            <h1 className="text-4xl font-bold tracking-tight">{profile.name}, {profile.age}</h1>
            {profile.isOnline && (
              <div className="w-3 h-3 bg-emerald-400 rounded-full border-2 border-white animate-pulse" />
            )}
          </div>
          <p className="text-lg text-white/90 flex items-center gap-2 font-medium">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            {profile.location} • {profile.distance} km away
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="px-8 pt-8 pb-32 space-y-8 bg-white rounded-t-[40px] -mt-8 relative z-30">
        <div className="flex justify-between items-center">
          <div className="space-y-1">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Occupation</h2>
            <p className="text-slate-800 font-semibold">{profile.occupation}</p>
          </div>
          <div className="px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-bold uppercase tracking-widest border border-indigo-100">
            Seeking {profile.intent}
          </div>
        </div>

        <section className="space-y-3">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">About</h3>
          <p className="text-slate-700 leading-relaxed text-lg italic whitespace-pre-wrap">
            "{profile.bio}"
          </p>
        </section>

        <section className="space-y-4">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Interests</h3>
          <div className="flex flex-wrap gap-2">
            {profile.interests.map(interest => (
              <span key={interest} className="px-5 py-2 bg-slate-50 text-slate-600 border border-slate-100 rounded-2xl text-sm font-semibold">
                {interest}
              </span>
            ))}
          </div>
        </section>

        <section className="pt-6 border-t border-slate-100">
           <div className="bg-slate-50 rounded-3xl p-6 flex items-center gap-4 border border-slate-100">
             <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-indigo-600 shadow-sm">
               <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
             </div>
             <div>
               <h4 className="text-sm font-bold text-slate-800">Activity</h4>
               <p className="text-xs text-slate-500 font-medium">{profile.isOnline ? 'Online now' : `Last active: ${profile.lastActive || 'Away'}`}</p>
             </div>
           </div>
        </section>
      </div>

      {/* Action Bar */}
      {(onLike || onDislike) && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-6 px-8 py-4 bg-white/80 backdrop-blur-xl rounded-full shadow-2xl border border-white/50 z-[60]">
          <button 
            onClick={() => { onDislike?.(); onBack(); }}
            className="w-14 h-14 bg-white rounded-full shadow-lg flex items-center justify-center text-rose-500 hover:bg-rose-50 active:scale-90 transition-all border border-slate-100"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
          <button 
            onClick={() => { onLike?.(); onBack(); }}
            className="w-16 h-16 bg-indigo-600 rounded-full shadow-xl flex items-center justify-center text-white hover:bg-indigo-700 active:scale-90 transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
          </button>
        </div>
      )}
    </div>
  );
};

export default ProfileDetail;
