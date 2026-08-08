import React from 'react';
import { ShieldCheck, Activity, Dna, Dumbbell, AlertTriangle, BookOpen, Calculator, Bot, Sparkles, User, BarChart3 } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  openProtocolModal: () => void;
  openGeminiChatbot: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, openProtocolModal, openGeminiChatbot }) => {
  const navItems = [
    { id: 'overview', label: 'Overview', icon: Activity },
    { id: 'vitalstats', label: 'Supplement Analytics', icon: BarChart3 },
    { id: 'ed', label: 'Vascular ED', icon: Dna },
    { id: 'endocrine', label: 'Testosterone', icon: ShieldCheck },
    { id: 'fitness', label: 'Muscle & Power', icon: Dumbbell },
    { id: 'safety', label: 'Safety & Quality', icon: AlertTriangle },
    { id: 'references', label: 'Clinical Studies', icon: BookOpen },
    { id: 'about', label: 'About Me', icon: User },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-stone-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand */}
          <div 
            onClick={() => setActiveTab('overview')} 
            className="cursor-pointer group flex flex-col"
          >
            <div className="flex items-baseline gap-1">
              <span className="text-emerald-950 font-black text-2xl font-serif tracking-tight group-hover:text-emerald-800 transition">
                Dom-I-
              </span>
              <span className="text-amber-700 font-black text-2xl font-serif tracking-widest group-hover:text-amber-600 transition">
                Nately
              </span>
            </div>
            <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-stone-500">
              Health Informatics • Male Wellness
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-emerald-900 text-amber-300 shadow-xs'
                      : 'text-stone-600 hover:text-emerald-900 hover:bg-stone-100'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-amber-300' : 'text-stone-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={openGeminiChatbot}
              className="flex items-center gap-1.5 bg-emerald-950 hover:bg-emerald-900 text-amber-300 text-xs font-bold px-3.5 py-2.5 rounded-xl border border-emerald-800 shadow-xs transition transform active:scale-95"
            >
              <Bot className="w-4 h-4 text-amber-300" />
              <span>Ask Gemini AI</span>
              <Sparkles className="w-3 h-3 text-amber-400" />
            </button>

            <button
              onClick={openProtocolModal}
              className="flex items-center gap-2 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs transition transform active:scale-95"
            >
              <Calculator className="w-3.5 h-3.5 text-amber-200" />
              <span className="hidden sm:inline">Protocol Advisor</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Row */}
        <div className="lg:hidden flex overflow-x-auto py-2.5 space-x-2 border-t border-stone-100 custom-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition ${
                  isActive
                    ? 'bg-emerald-900 text-amber-300'
                    : 'bg-stone-100 text-stone-700'
                }`}
              >
                <Icon className="w-3 h-3" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
