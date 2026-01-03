
import React from 'react';

interface SettingsProps {
  onBack: () => void;
  onLogout: () => void;
}

const Settings: React.FC<SettingsProps> = ({ onBack, onLogout }) => {
  const sections = [
    {
      title: 'Account Settings',
      items: [
        { label: 'Phone Number', value: '+44 7700 900000', icon: 'Phone' },
        { label: 'Email', value: 'alex.design@example.com', icon: 'Mail' },
        { label: 'Verify Identity', value: 'Verified', status: 'success', icon: 'ShieldCheck' },
      ]
    },
    {
      title: 'Preferences',
      items: [
        { label: 'Notifications', value: 'On', icon: 'Bell' },
        { label: 'Privacy Mode', value: 'Off', icon: 'EyeOff' },
        { label: 'Language', value: 'English (UK)', icon: 'Globe' },
      ]
    },
    {
      title: 'Safety & Support',
      items: [
        { label: 'Safety Center', icon: 'Shield' },
        { label: 'Help & Support', icon: 'LifeBuoy' },
        { label: 'Community Guidelines', icon: 'Users' },
      ]
    }
  ];

  return (
    <div className="h-full bg-slate-50 flex flex-col">
      {/* Header */}
      <div className="p-4 bg-white border-b border-slate-100 flex items-center gap-4">
        <button onClick={onBack} className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <h2 className="font-bold text-slate-800">Settings</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        {sections.map((section, idx) => (
          <div key={idx} className="space-y-3">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-2">
              {section.title}
            </h3>
            <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm">
              {section.items.map((item, iIdx) => (
                <button 
                  key={iIdx}
                  className={`w-full flex items-center justify-between p-4 text-left hover:bg-slate-50 transition-colors ${iIdx !== section.items.length - 1 ? 'border-b border-slate-50' : ''}`}
                >
                  <span className="text-sm font-semibold text-slate-700">{item.label}</span>
                  <div className="flex items-center gap-2">
                    {item.value && (
                      <span className={`text-xs font-medium ${item.status === 'success' ? 'text-emerald-500' : 'text-slate-400'}`}>
                        {item.value}
                      </span>
                    )}
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-300"><path d="m9 18 6-6-6-6"/></svg>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}

        <div className="pt-4 space-y-4">
          <button 
            onClick={onLogout}
            className="w-full py-4 bg-white text-rose-500 rounded-3xl font-bold text-sm shadow-sm border border-slate-100 active:scale-[0.98] transition-all"
          >
            Log Out
          </button>
          
          <button className="w-full py-4 text-slate-400 font-bold text-[10px] uppercase tracking-widest">
            Delete Account
          </button>
        </div>

        <div className="text-center pb-10">
          <p className="text-[10px] text-slate-300 font-medium">SERENE VERSION 1.0.4 (PROTOTYPE)</p>
        </div>
      </div>
    </div>
  );
};

export default Settings;
