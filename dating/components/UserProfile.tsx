
import React, { useState } from 'react';
import { Profile } from '../types';
import { INTERESTS_LIST } from '../constants';

interface UserProfileProps {
  user: Profile;
  onUpdate: (updatedUser: Profile) => void;
  onNavigateToSettings: () => void;
}

const UserProfile: React.FC<UserProfileProps> = ({ user, onUpdate, onNavigateToSettings }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState<Profile>({ ...user });
  const [smartPhotos, setSmartPhotos] = useState(true);

  const handleSave = () => {
    onUpdate(editedUser);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedUser({ ...user });
    setIsEditing(false);
  };

  const toggleInterest = (interest: string) => {
    const current = editedUser.interests;
    if (current.includes(interest)) {
      setEditedUser({ ...editedUser, interests: current.filter(i => i !== interest) });
    } else {
      setEditedUser({ ...editedUser, interests: [...current, interest] });
    }
  };

  const movePhotoToFront = (index: number) => {
    const newPhotos = [...editedUser.photos];
    const [photo] = newPhotos.splice(index, 1);
    newPhotos.unshift(photo);
    setEditedUser({ ...editedUser, photos: newPhotos });
  };

  const removePhoto = (index: number) => {
    if (editedUser.photos.length <= 1) return;
    const newPhotos = editedUser.photos.filter((_, i) => i !== index);
    setEditedUser({ ...editedUser, photos: newPhotos });
  };

  const addPhoto = () => {
    if (editedUser.photos.length >= 9) return;
    const randomId = Math.floor(Math.random() * 200) + 100;
    const newPhoto = `https://picsum.photos/id/${randomId}/600/800`;
    setEditedUser({ ...editedUser, photos: [...editedUser.photos, newPhoto] });
  };

  return (
    <div className="h-full bg-slate-50 overflow-y-auto pb-24">
      {/* Header Image Section */}
      <div className="relative h-72">
        <img 
          src={user.photos[0]} 
          alt={user.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        
        {!isEditing ? (
          <button 
            onClick={() => setIsEditing(true)}
            className="absolute bottom-6 right-6 px-6 py-2.5 bg-white text-indigo-600 rounded-2xl shadow-xl font-bold text-sm flex items-center gap-2 active:scale-95 transition-transform"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>
            Edit Profile
          </button>
        ) : (
          <div className="absolute bottom-6 left-6 right-6 flex gap-3">
            <button 
              onClick={handleCancel}
              className="flex-1 py-3 bg-white/20 backdrop-blur-md text-white rounded-2xl font-bold text-sm border border-white/30 active:scale-95 transition-transform"
            >
              Cancel
            </button>
            <button 
              onClick={handleSave}
              className="flex-1 py-3 bg-indigo-600 text-white rounded-2xl font-bold text-sm shadow-xl active:scale-95 transition-transform"
            >
              Save Changes
            </button>
          </div>
        )}
      </div>

      <div className="px-6 -mt-8 relative z-10">
        <div className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100 space-y-8">
          
          {/* Photos Management Section (Edit Mode Only) */}
          {isEditing && (
            <section className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Media Optimization</h3>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-indigo-600 uppercase">Smart Photos</span>
                  <button 
                    onClick={() => setSmartPhotos(!smartPhotos)}
                    className={`w-8 h-4 rounded-full relative transition-colors ${smartPhotos ? 'bg-indigo-600' : 'bg-slate-200'}`}
                  >
                    <div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-transform ${smartPhotos ? 'translate-x-4.5' : 'translate-x-0.5'}`} />
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {editedUser.photos.map((photo, index) => (
                  <div key={index} className="relative aspect-[3/4] group">
                    <img src={photo} className="w-full h-full object-cover rounded-2xl border border-slate-100" />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl flex flex-col items-center justify-center gap-2">
                      {index !== 0 && (
                        <button 
                          onClick={() => movePhotoToFront(index)}
                          className="p-2 bg-white text-indigo-600 rounded-full shadow-lg hover:scale-110 transition-transform"
                          title="Set as primary"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>
                        </button>
                      )}
                      <button 
                        onClick={() => removePhoto(index)}
                        className="p-2 bg-white text-rose-500 rounded-full shadow-lg hover:scale-110 transition-transform"
                        title="Delete"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                      </button>
                    </div>
                    {index === 0 && (
                      <div className="absolute -top-1 -right-1 px-2 py-0.5 bg-indigo-600 text-white text-[8px] font-bold rounded-full border border-white shadow-sm">
                        MAIN
                      </div>
                    )}
                  </div>
                ))}
                {editedUser.photos.length < 9 && (
                  <button 
                    onClick={addPhoto}
                    className="aspect-[3/4] border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-slate-400 hover:border-indigo-300 hover:text-indigo-400 hover:bg-indigo-50/50 transition-all"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                    <span className="text-[10px] font-bold mt-1">ADD</span>
                  </button>
                )}
              </div>
              <p className="text-[10px] text-slate-400 text-center italic">Smart Photos automatically reorders your photos to show the best one first.</p>
            </section>
          )}

          {/* Main Info */}
          <div>
            {!isEditing ? (
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{user.name}, {user.age}</h1>
                  <p className="text-slate-500 font-medium mt-1">{user.occupation}</p>
                </div>
                <div className="px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-bold uppercase tracking-widest border border-indigo-100">
                  {user.intent}
                </div>
              </div>
            ) : (
              <div className="space-y-4 pt-4 border-t border-slate-50">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Current Role</label>
                  <input 
                    type="text"
                    value={editedUser.occupation}
                    onChange={(e) => setEditedUser({ ...editedUser, occupation: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Dating Intent</label>
                  <select 
                    value={editedUser.intent}
                    onChange={(e) => setEditedUser({ ...editedUser, intent: e.target.value as any })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all appearance-none"
                  >
                    <option value="Serious">Serious</option>
                    <option value="Marriage">Marriage</option>
                    <option value="Long-term">Long-term</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* Bio Section */}
          <section>
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">About Me</h3>
            {!isEditing ? (
              <p className="text-slate-700 text-sm leading-relaxed italic whitespace-pre-wrap">
                "{user.bio}"
              </p>
            ) : (
              <textarea 
                rows={4}
                value={editedUser.bio}
                onChange={(e) => setEditedUser({ ...editedUser, bio: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all resize-none italic"
                placeholder="Share your story..."
              />
            )}
          </section>

          {/* Interests Section */}
          <section>
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Interests</h3>
            {!isEditing ? (
              <div className="flex flex-wrap gap-2">
                {user.interests.map(item => (
                  <span key={item} className="px-4 py-1.5 bg-slate-50 text-slate-600 border border-slate-100 rounded-full text-xs font-semibold">
                    {item}
                  </span>
                ))}
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {INTERESTS_LIST.map(interest => (
                  <button 
                    key={interest}
                    onClick={() => toggleInterest(interest)}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                      editedUser.interests.includes(interest)
                        ? 'bg-indigo-600 border-indigo-600 text-white'
                        : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
                    }`}
                  >
                    {interest}
                  </button>
                ))}
              </div>
            )}
          </section>

          {/* Verification (Static for demo) */}
          {!isEditing && (
            <section className="pt-4 border-t border-slate-50">
              <div className="bg-emerald-50/50 rounded-3xl p-5 flex items-center gap-4 border border-emerald-100/50">
                <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 shadow-sm shadow-emerald-100">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-emerald-900">Identity Verified</h4>
                  <p className="text-[11px] text-emerald-700 font-medium">Your profile is more visible to serious users.</p>
                </div>
              </div>
            </section>
          )}
        </div>
      </div>

      {!isEditing && (
        <div className="px-6 py-8">
          <button 
            onClick={onNavigateToSettings}
            className="w-full py-4 bg-slate-200/50 text-slate-500 rounded-3xl font-bold text-xs uppercase tracking-widest hover:bg-slate-200 transition-colors"
          >
            Account Settings
          </button>
        </div>
      )}
    </div>
  );
};

export default UserProfile;
