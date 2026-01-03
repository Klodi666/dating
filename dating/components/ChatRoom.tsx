
import React, { useState, useEffect, useRef } from 'react';
import { Match, Message, Profile } from '../types';
import { generateIcebreaker } from '../services/geminiService';

interface ChatRoomProps {
  match: Match;
  userProfile: Profile;
  onBack: () => void;
}

const ChatRoom: React.FC<ChatRoomProps> = ({ match, userProfile, onBack }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      senderId: match.profile.id,
      text: "Hi Alex! It's great to match with you.\n\nI noticed we both love photography. Have you explored any new spots lately?",
      timestamp: Date.now() - 3600000
    }
  ]);
  const [input, setInput] = useState('');
  const [icebreakers, setIcebreakers] = useState<string[]>([]);
  const [loadingIcebreakers, setLoadingIcebreakers] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const loadIcebreakers = async () => {
    setLoadingIcebreakers(true);
    const suggestions = await generateIcebreaker(userProfile, match.profile);
    setIcebreakers(suggestions);
    setLoadingIcebreakers(false);
  };

  const handleSend = (text: string = input) => {
    if (!text.trim()) return;
    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: userProfile.id,
      text: text,
      timestamp: Date.now()
    };
    setMessages([...messages, newMessage]);
    setInput('');
    setIcebreakers([]); // Clear icebreakers after sending
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="h-full bg-white flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-slate-100 flex items-center gap-3">
        <button onClick={onBack} className="text-slate-400 hover:text-slate-600">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div className="flex-1 flex items-center gap-3">
          <img 
            src={match.profile.photos[0]} 
            alt={match.profile.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h2 className="font-semibold text-slate-800 leading-tight">{match.profile.name}</h2>
            <p className={`text-[10px] font-bold flex items-center gap-1 ${match.profile.isOnline ? 'text-emerald-500' : 'text-slate-400'}`}>
              {match.profile.isOnline ? 'Online now' : match.profile.lastActive || 'Active recently'}
            </p>
          </div>
        </div>
        <button className="text-slate-400">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
        </button>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
        <div className="text-center py-4">
          <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold bg-white px-3 py-1 rounded-full border border-slate-100 shadow-sm">
            Matched on Serene
          </span>
        </div>
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex ${msg.senderId === userProfile.id ? 'justify-end' : 'justify-start'}`}
          >
            <div 
              className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm whitespace-pre-wrap ${
                msg.senderId === userProfile.id 
                  ? 'bg-indigo-600 text-white rounded-tr-none' 
                  : 'bg-white text-slate-700 shadow-sm rounded-tl-none border border-slate-100'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* AI Icebreakers Suggestion */}
      {icebreakers.length > 0 && (
        <div className="px-4 py-3 bg-indigo-50/50 border-t border-indigo-100">
          <div className="flex items-center gap-1 mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-600"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
            <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-tighter">AI Icebreakers</span>
          </div>
          <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
            {icebreakers.map((text, i) => (
              <button 
                key={i}
                onClick={() => handleSend(text)}
                className="whitespace-nowrap px-4 py-2 bg-white border border-indigo-200 rounded-full text-xs text-indigo-600 hover:bg-indigo-600 hover:text-white transition-colors shadow-sm"
              >
                {text}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="p-4 bg-white border-t border-slate-50">
        <div className="flex items-end gap-2 bg-slate-100 rounded-[24px] px-4 py-2">
          {icebreakers.length === 0 && (
            <button 
              onClick={loadIcebreakers}
              disabled={loadingIcebreakers}
              className="text-indigo-600 p-1 disabled:opacity-50 mb-1"
              title="Get AI Suggestions"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
            </button>
          )}
          <textarea 
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a thoughtful message..."
            className="flex-1 bg-transparent py-2 text-sm focus:outline-none text-slate-700 resize-none max-h-32 min-h-[38px]"
            style={{ height: 'auto' }}
            onInput={(e) => {
              const target = e.target as HTMLTextAreaElement;
              target.style.height = 'auto';
              target.style.height = `${target.scrollHeight}px`;
            }}
          />
          <button 
            onClick={() => handleSend()}
            disabled={!input.trim()}
            className="text-indigo-600 p-1 disabled:opacity-30 mb-1"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
          </button>
        </div>
        <p className="text-[9px] text-center text-slate-400 mt-2">Press Enter to send, Shift + Enter for new line</p>
      </div>
    </div>
  );
};

export default ChatRoom;
