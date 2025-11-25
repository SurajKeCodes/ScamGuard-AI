import React, { useState } from 'react';
import { Dashboard } from './features/Dashboard';
import { JobScanner } from './features/JobScanner';
import { PhishingScanner } from './features/PhishingScanner';
import { PaymentScanner } from './features/PaymentScanner';
import { IdentityScanner } from './features/IdentityScanner';
import { CareerTools } from './features/CareerTools';
import { ScamAcademy } from './features/ScamAcademy';
import { AudioScanner } from './features/AudioScanner';
import { SOSCenter } from './features/SOSCenter';
import { InterviewCoach } from './features/InterviewCoach';
import { Shield } from 'lucide-react';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch(currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentPage} />;
      case 'job':
        return <JobScanner onBack={() => setCurrentPage('dashboard')} />;
      case 'phishing':
        return <PhishingScanner onBack={() => setCurrentPage('dashboard')} />;
      case 'payment':
        return <PaymentScanner onBack={() => setCurrentPage('dashboard')} />;
      case 'identity':
        return <IdentityScanner onBack={() => setCurrentPage('dashboard')} />;
      case 'career':
        return <CareerTools onBack={() => setCurrentPage('dashboard')} />;
      case 'academy':
        return <ScamAcademy onBack={() => setCurrentPage('dashboard')} />;
      case 'audio':
        return <AudioScanner onBack={() => setCurrentPage('dashboard')} />;
      case 'sos':
        return <SOSCenter onBack={() => setCurrentPage('dashboard')} />;
      case 'interview':
        return <InterviewCoach onBack={() => setCurrentPage('dashboard')} />;
      default:
        return <Dashboard onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-500/30">
      {/* Navbar - Hidden on Print */}
      <nav className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-50 shadow-lg shadow-black/20 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setCurrentPage('dashboard')}>
            <div className="relative">
                <div className="absolute inset-0 bg-blue-500 blur-lg opacity-20 group-hover:opacity-40 transition-opacity"></div>
                <div className="bg-gradient-to-tr from-blue-600 to-indigo-600 p-2 rounded-xl relative z-10 shadow-inner border border-white/10">
                    <Shield className="w-6 h-6 text-white" />
                </div>
            </div>
            <div>
                <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                ScamGuard AI
                </span>
                <span className="text-[10px] block text-emerald-400 font-mono tracking-wider">ONLINE & SECURE</span>
            </div>
          </div>
          <div className="text-xs text-slate-500 hidden sm:flex items-center gap-2 border border-slate-800 px-3 py-1 rounded-full bg-slate-900">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Gemini 2.5 Flash Connected
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-20">
        {renderPage()}
      </main>
      
      {/* Footer - Hidden on Print */}
      <footer className="border-t border-slate-800 bg-slate-950 mt-auto py-10 text-center text-slate-600 text-sm no-print">
        <p className="font-medium text-slate-500">&copy; {new Date().getFullYear()} ScamGuard AI.</p>
        <p className="mt-2 text-xs max-w-md mx-auto leading-relaxed">
            This tool uses Artificial Intelligence to analyze patterns. Always verify with official sources. 
            Do not share sensitive passwords or OTPs even with this tool.
        </p>
      </footer>
    </div>
  );
};

export default App;