
import React, { useState } from 'react';
import { INTERESTS_LIST } from '../constants';

interface FiltersProps {
  onBack: () => void;
}

const Filters: React.FC<FiltersProps> = ({ onBack }) => {
  const [ageRange, setAgeRange] = useState([24, 38]);
  const [distance, setDistance] = useState(25);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [showOnlyOnline, setShowOnlyOnline] = useState(false);
  const [activeToday, setActiveToday] = useState(true);

  const toggleInterest = (interest: string) => {
    setSelectedInterests(prev => 
      prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]
    );
  };

  return (
    <div className="h-full bg-white flex flex-col">
      <div className="p-4 border-b border-slate-100 flex items-center justify-between">
        <button onClick={onBack} className="text-slate-400 hover:text-slate-600 p-1">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
        <h2 className="font-bold text-slate-800">Preferences</h2>
        <button onClick={onBack} className="text-indigo-600 font-bold text-sm">Save</button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 pb-20">
        {/* Activity Status */}
        <section>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Activity Status</h3>
          <div className="space-y-3">
            <label className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-emerald-400 rounded-full" />
                <span className="text-sm font-semibold text-slate-700">Online Now</span>
              </div>
              <input 
                type="checkbox" 
                checked={showOnlyOnline}
                onChange={() => setShowOnlyOnline(!showOnlyOnline)}
                className="w-5 h-5 rounded-full border-slate-300 text-indigo-600 focus:ring-indigo-600" 
              />
            </label>
            <label className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-slate-300 rounded-full" />
                <span className="text-sm font-semibold text-slate-700">Active Today</span>
              </div>
              <input 
                type="checkbox" 
                checked={activeToday}
                onChange={() => setActiveToday(!activeToday)}
                className="w-5 h-5 rounded-full border-slate-300 text-indigo-600 focus:ring-indigo-600" 
              />
            </label>
          </div>
        </section>

        {/* Age Range */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Age Range</h3>
            <span className="text-indigo-600 text-sm font-bold">{ageRange[0]} - {ageRange[1]}</span>
          </div>
          <input 
            type="range" 
            min="18" 
            max="60" 
            className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
        </section>

        {/* Distance */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Maximum Distance</h3>
            <span className="text-indigo-600 text-sm font-bold">{distance} km</span>
          </div>
          <input 
            type="range" 
            min="1" 
            max="150" 
            value={distance}
            onChange={(e) => setDistance(parseInt(e.target.value))}
            className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
        </section>

        {/* Intent */}
        <section>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Looking For</h3>
          <div className="grid grid-cols-1 gap-3">
            {['Marriage', 'Serious Relationship', 'Long-term', 'Friends First'].map(type => (
              <label key={type} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl cursor-pointer hover:bg-slate-100 transition-colors">
                <span className="text-sm font-semibold text-slate-700">{type}</span>
                <input type="checkbox" className="w-5 h-5 rounded-full border-slate-300 text-indigo-600 focus:ring-indigo-600" />
              </label>
            ))}
          </div>
        </section>

        {/* Interests */}
        <section>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Shared Interests</h3>
          <div className="flex flex-wrap gap-2">
            {INTERESTS_LIST.map(interest => (
              <button 
                key={interest}
                onClick={() => toggleInterest(interest)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all border ${
                  selectedInterests.includes(interest) 
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-md' 
                    : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-300'
                }`}
              >
                {interest}
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Filters;
