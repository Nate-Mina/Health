import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { BiologicalCascades } from './components/BiologicalCascades';
import { VascularEdModule } from './components/VascularEdModule';
import { EndocrineModule } from './components/EndocrineModule';
import { HypertrophyModule } from './components/HypertrophyModule';
import { SafetyModule } from './components/SafetyModule';
import { BibliographySection } from './components/BibliographySection';
import { ProtocolBuilder } from './components/ProtocolBuilder';
import { MedicalDisclaimerSection } from './components/MedicalDisclaimerSection';
import { AboutMeModule } from './components/AboutMeModule';
import { VitalStatsPortalModule } from './components/VitalStatsPortalModule';
import { GeminiChatbot } from './components/GeminiChatbot';
import { Footer } from './components/Footer';
import { Bot, Sparkles } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [isProtocolModalOpen, setIsProtocolModalOpen] = useState<boolean>(false);
  const [isGeminiChatbotOpen, setIsGeminiChatbotOpen] = useState<boolean>(false);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-stone-900 flex flex-col font-sans selection:bg-amber-200 selection:text-stone-900 custom-scrollbar relative">
      {/* Sticky Top Header */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={handleTabChange}
        openProtocolModal={() => setIsProtocolModalOpen(true)}
        openGeminiChatbot={() => setIsGeminiChatbotOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Render Overview Tab */}
        {activeTab === 'overview' && (
          <>
            <HeroSection 
              onExploreClick={handleTabChange} 
              openProtocolModal={() => setIsProtocolModalOpen(true)} 
              openGeminiChatbot={() => setIsGeminiChatbotOpen(true)}
            />
            <BiologicalCascades />
            <VascularEdModule />
            <EndocrineModule />
            <HypertrophyModule />
            <SafetyModule />
            <MedicalDisclaimerSection />
            <BibliographySection />
          </>
        )}

        {/* Render Specific Tab Focus */}
        {activeTab === 'vitalstats' && (
          <>
            <VitalStatsPortalModule />
            <MedicalDisclaimerSection />
          </>
        )}

        {activeTab === 'ed' && (
          <>
            <VascularEdModule />
            <BiologicalCascades />
            <MedicalDisclaimerSection />
            <BibliographySection />
          </>
        )}

        {activeTab === 'endocrine' && (
          <>
            <EndocrineModule />
            <BiologicalCascades />
            <MedicalDisclaimerSection />
            <BibliographySection />
          </>
        )}

        {activeTab === 'fitness' && (
          <>
            <HypertrophyModule />
            <MedicalDisclaimerSection />
            <BibliographySection />
          </>
        )}

        {activeTab === 'safety' && (
          <>
            <SafetyModule />
            <MedicalDisclaimerSection />
            <BibliographySection />
          </>
        )}

        {activeTab === 'references' && (
          <>
            <MedicalDisclaimerSection />
            <BibliographySection />
          </>
        )}

        {activeTab === 'about' && (
          <>
            <AboutMeModule />
            <MedicalDisclaimerSection />
          </>
        )}
      </main>

      {/* Floating Gemini Chatbot Quick Button */}
      <button
        onClick={() => setIsGeminiChatbotOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-emerald-950 text-amber-300 p-4 rounded-2xl border-2 border-amber-400/80 shadow-2xl hover:scale-105 active:scale-95 transition flex items-center gap-2.5 group"
        title="Ask Gemini Clinical AI"
      >
        <div className="relative">
          <Bot className="w-6 h-6 text-amber-300" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-400 rounded-full animate-ping" />
        </div>
        <span className="font-bold text-xs pr-1 group-hover:inline hidden sm:inline text-white">
          Ask Clinical AI
        </span>
        <Sparkles className="w-4 h-4 text-amber-400" />
      </button>

      {/* Gemini Chatbot Modal */}
      <GeminiChatbot 
        isOpen={isGeminiChatbotOpen}
        onClose={() => setIsGeminiChatbotOpen(false)}
      />

      {/* Protocol Builder Modal */}
      <ProtocolBuilder 
        isOpen={isProtocolModalOpen}
        onClose={() => setIsProtocolModalOpen(false)}
      />

      {/* Footer */}
      <Footer 
        setActiveTab={handleTabChange}
        openProtocolModal={() => setIsProtocolModalOpen(true)}
      />
    </div>
  );
}
