import React, { useEffect, useState } from 'react';
import { Card } from '../components/UIComponents';
import { Briefcase, Link as LinkIcon, CreditCard, Shield, UserCheck, Activity, Globe, Zap, FileText, Brain, Mic, Siren, MessageSquare, Map as MapIcon } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface DashboardProps {
  onNavigate: (page: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const tools = [
    {
      id: 'job',
      title: 'Job Scanner',
      description: 'Analyze offers & contracts.',
      icon: Briefcase,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10',
      border: 'border-blue-500/20'
    },
    {
      id: 'audio',
      title: 'Voice Shield',
      description: 'Detect deepfake & scam calls.',
      icon: Mic,
      color: 'text-rose-400',
      bg: 'bg-rose-500/10',
      border: 'border-rose-500/20'
    },
    {
      id: 'phishing',
      title: 'Phishing Guard',
      description: 'Scan URLs & suspicious SMS.',
      icon: LinkIcon,
      color: 'text-purple-400',
      bg: 'bg-purple-500/10',
      border: 'border-purple-500/20'
    },
    {
      id: 'payment',
      title: 'Payment Intel',
      description: 'Validate UPI, Cards & QR.',
      icon: CreditCard,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20'
    },
    {
      id: 'identity',
      title: 'Identity Check',
      description: 'Spot catfish & bot profiles.',
      icon: UserCheck,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10',
      border: 'border-amber-500/20'
    },
    {
      id: 'interview',
      title: 'Mock Interview',
      description: 'AI Coach to ace your job.',
      icon: MessageSquare,
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/10',
      border: 'border-cyan-500/20'
    },
    {
      id: 'career',
      title: 'Career Tools',
      description: 'ATS Resume & Builder.',
      icon: FileText,
      color: 'text-indigo-400',
      bg: 'bg-indigo-500/10',
      border: 'border-indigo-500/20'
    },
    {
      id: 'academy',
      title: 'Scam Academy',
      description: 'Learn to spot fraud.',
      icon: Brain,
      color: 'text-pink-400',
      bg: 'bg-pink-500/10',
      border: 'border-pink-500/20'
    }
  ];

  const [scamTicker, setScamTicker] = useState("Loading global threat feed...");
  
  useEffect(() => {
    const scams = [
      "⚠️ ALERT: 'Task Scam' detecting in WhatsApp groups via +91 numbers",
      "🛡️ BLOCKED: Phishing site 'sbi-update-kyc.net'",
      "⚠️ ALERT: Fake 'FedEx' delivery SMS circulating",
      "🛡️ BLOCKED: Malicious UPI request from 'refund@paytm-business'",
      "⚠️ ALERT: Deepfake video calls used in 'Digital Arrest' scams"
    ];
    let i = 0;
    const interval = setInterval(() => {
      setScamTicker(scams[i]);
      i = (i + 1) % scams.length;
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const protectionData = [
    { name: 'Scams Blocked', value: 65, color: '#3b82f6' },
    { name: 'Safe Traffic', value: 35, color: '#10b981' },
  ];

  return (
    <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
      
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 border border-slate-700/50 p-8 md:p-12 text-center md:text-left shadow-2xl">
        {/* Animated Map Background Effect */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-red-500 rounded-full animate-ping"></div>
            <div className="absolute top-1/2 left-3/4 w-2 h-2 bg-blue-500 rounded-full animate-ping delay-700"></div>
            <div className="absolute bottom-1/3 left-1/2 w-2 h-2 bg-emerald-500 rounded-full animate-ping delay-300"></div>
            <div className="grid grid-cols-6 grid-rows-4 h-full w-full">
                {Array.from({length: 24}).map((_, i) => (
                    <div key={i} className="border-[0.5px] border-slate-700/30"></div>
                ))}
            </div>
        </div>

        <div className="absolute top-0 right-0 p-4 opacity-10 md:opacity-20 pointer-events-none">
           <Shield className="w-64 h-64 text-blue-400" />
        </div>
        
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider mb-4">
             <Zap size={14} /> Unified Defense Protocol v4.0
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Advanced Fraud <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Defense System</span>
          </h1>
          <p className="text-slate-300 text-lg mb-8 leading-relaxed max-w-xl">
            Detect Audio Deepfakes, Payment Scams, and Fake Jobs. 
            Includes <strong>SOS Recovery</strong> and <strong>AI Interview Coaching</strong>.
          </p>
          <div className="flex flex-wrap gap-4">
             <button onClick={() => onNavigate('job')} className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-semibold shadow-lg shadow-blue-500/20 transition-all hover:scale-105">
                Scan Job Offer
             </button>
             <button onClick={() => onNavigate('sos')} className="px-6 py-3 bg-red-600 hover:bg-red-500 text-white border border-red-500 rounded-lg font-bold shadow-[0_0_20px_rgba(220,38,38,0.4)] transition-all animate-pulse hover:animate-none flex items-center gap-2">
                <Siren size={20} /> SOS: I've Been Scammed
             </button>
          </div>
        </div>
      </div>

      {/* Live Threat Ticker */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-3 flex items-center gap-3 overflow-hidden">
        <div className="flex items-center gap-2 text-red-400 font-bold text-xs whitespace-nowrap animate-pulse">
            <Activity size={16} /> LIVE THREATS
        </div>
        <div className="h-4 w-[1px] bg-slate-700"></div>
        <div className="text-sm text-slate-400 flex-1 truncate font-mono">
            {scamTicker}
        </div>
      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {tools.map((tool) => (
          <button 
            key={tool.id}
            onClick={() => onNavigate(tool.id)}
            className={`group text-left p-5 rounded-xl border bg-slate-900/40 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${tool.border} hover:bg-slate-800/80`}
          >
            <div className={`p-2.5 rounded-lg w-fit mb-3 ${tool.bg} group-hover:scale-110 transition-transform`}>
                <tool.icon className={`w-5 h-5 ${tool.color}`} />
            </div>
            <h3 className="text-base font-bold text-slate-100 mb-1 group-hover:text-white">
              {tool.title}
            </h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              {tool.description}
            </p>
          </button>
        ))}
      </div>
      
      {/* Global Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-4">
         <Card className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-6">
             <div className="flex items-center gap-4">
                 <div className="bg-blue-500/10 p-3 rounded-lg"><Globe className="text-blue-400 w-6 h-6" /></div>
                 <div>
                     <div className="text-2xl font-bold text-white">12,405</div>
                     <div className="text-xs text-slate-400 uppercase tracking-wider">Scams Prevented</div>
                 </div>
             </div>
             <div className="flex items-center gap-4">
                 <div className="bg-emerald-500/10 p-3 rounded-lg"><Shield className="text-emerald-400 w-6 h-6" /></div>
                 <div>
                     <div className="text-2xl font-bold text-white">$2.5M+</div>
                     <div className="text-xs text-slate-400 uppercase tracking-wider">Potential Loss Saved</div>
                 </div>
             </div>
             <div className="flex items-center gap-4">
                 <div className="bg-purple-500/10 p-3 rounded-lg"><UserCheck className="text-purple-400 w-6 h-6" /></div>
                 <div>
                     <div className="text-2xl font-bold text-white">99.9%</div>
                     <div className="text-xs text-slate-400 uppercase tracking-wider">AI Accuracy Rate</div>
                 </div>
             </div>
         </Card>

         <Card className="flex items-center justify-between p-4 relative overflow-hidden">
            <div className="z-10">
                <h4 className="font-bold text-slate-200">Community Safety</h4>
                <p className="text-xs text-slate-400 mt-1">Real-time heuristics</p>
            </div>
            <div className="h-16 w-16">
                 <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie data={protectionData} innerRadius={20} outerRadius={30} dataKey="value">
                            {protectionData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} stroke="none"/>
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
            </div>
         </Card>
      </div>
    </div>
  );
};