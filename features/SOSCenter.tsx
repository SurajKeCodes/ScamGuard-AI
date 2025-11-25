import React, { useState } from 'react';
import { Card, Button } from '../components/UIComponents';
import { Siren, ArrowLeft, Lock, PhoneCall, AlertTriangle, ShieldAlert, CreditCard, Video, Ban, EyeOff } from 'lucide-react';

export const SOSCenter = ({ onBack }: { onBack: () => void }) => {
  const [step, setStep] = useState(0);

  const steps = [
      {
          id: 'START',
          title: "Don't Panic. Let's secure your accounts.",
          desc: "What type of scam happened?",
          options: [
              { label: "Digital Arrest / Fake Police Call", next: 'DIGITAL_ARREST' },
              { label: "Sextortion / Video Call Blackmail", next: 'SEXTORTION' },
              { label: "Money Stolen (UPI/Bank)", next: 'BANK' },
              { label: "Shared OTP / Password", next: 'CREDENTIALS' },
              { label: "Identity Theft (Aadhar/Pan)", next: 'ID' }
          ]
      },
      {
          id: 'DIGITAL_ARREST',
          title: "Digital Arrest Protocol",
          desc: "Scammers impersonating Police/CBI/FedEx.",
          actions: [
              { icon: PhoneCall, label: "CUT THE CALL NOW", sub: "Real police never arrest you via video call." },
              { icon: Ban, label: "Do Not Transfer Money", sub: "They will claim it's for 'verification'. It is a lie." },
              { icon: Video, label: "Do Not Share Screen", sub: "Stop screen sharing immediately. They can steal OTPs." },
              { icon: AlertTriangle, label: "Call 1930", sub: "Report the number to Cyber Crime immediately." }
          ]
      },
      {
          id: 'SEXTORTION',
          title: "Sextortion Protocol",
          desc: "Blackmail using morphed/private videos.",
          actions: [
              { icon: Ban, label: "DO NOT PAY", sub: "Paying never stops them. They will demand more." },
              { icon: EyeOff, label: "Lock Social Media", sub: "Make all accounts private so they can't find your friends." },
              { icon: AlertTriangle, label: "File FIR Immediately", sub: "Visit cybercrime.gov.in. This is a serious crime." },
              { icon: PhoneCall, label: "Block & Ignore", sub: "Cut all communication. Do not plead with them." }
          ]
      },
      {
          id: 'BANK',
          title: "Financial Fraud Protocol",
          desc: "Act immediately to freeze funds.",
          actions: [
              { icon: PhoneCall, label: "Call 1930 (Cyber Crime Helpline)", sub: "Dial immediately within the golden hour." },
              { icon: Lock, label: "Freeze Bank Account", sub: "Use your bank's app or call support to block transactions." },
              { icon: CreditCard, label: "Block Cards", sub: "Permanently block Credit/Debit cards involved." }
          ]
      },
      {
          id: 'CREDENTIALS',
          title: "Account Compromise Protocol",
          desc: "Secure your digital identity.",
          actions: [
              { icon: Lock, label: "Change Passwords", sub: "Immediately change passwords for Email and Banking." },
              { icon: ShieldAlert, label: "Enable 2FA", sub: "Turn on Two-Factor Authentication everywhere." },
              { icon: PhoneCall, label: "Log out all devices", sub: "Check 'Active Sessions' in WhatsApp/Gmail and log out unknown devices." }
          ]
      },
      {
          id: 'ID',
          title: "Identity Theft Protocol",
          desc: "Prevent misuse of your documents.",
          actions: [
              { icon: Lock, label: "Lock Aadhar Biometrics", sub: "Go to mAadhaar app or website and lock biometrics." },
              { icon: AlertTriangle, label: "File Police FIR", sub: "Visit cybercrime.gov.in and file a formal complaint." },
              { icon: ShieldAlert, label: "Monitor CIBIL", sub: "Check credit report for unauthorized loans in your name." }
          ]
      }
  ];

  const currentStep = step === 0 ? steps[0] : steps.find(s => s.id === (step as any));

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-20">
      <div className="flex items-center gap-4 mb-6">
        <button onClick={onBack} className="p-2 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors">
            <ArrowLeft size={24} />
        </button>
        <div>
            <h2 className="text-2xl font-bold text-red-500 flex items-center gap-2 animate-pulse">
                <Siren /> SOS Emergency Response
            </h2>
            <p className="text-slate-400 text-sm">Follow these steps immediately if you have been scammed.</p>
        </div>
      </div>

      <Card className="border-red-500/30 bg-red-950/10 p-8">
          <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-white mb-2">{currentStep?.title}</h3>
              <p className="text-slate-300">{currentStep?.desc}</p>
          </div>

          {step === 0 ? (
              <div className="grid gap-4">
                  {currentStep?.options?.map((opt, i) => (
                      <button 
                        key={i}
                        onClick={() => setStep(opt.next as any)}
                        className="p-4 bg-slate-800 hover:bg-red-900/40 border border-slate-700 hover:border-red-500/50 rounded-xl text-left transition-all flex justify-between items-center group"
                      >
                          <span className="font-semibold text-slate-200 group-hover:text-white">{opt.label}</span>
                          <ArrowLeft className="rotate-180 text-slate-500 group-hover:text-red-400" size={20} />
                      </button>
                  ))}
              </div>
          ) : (
             <div className="space-y-4">
                 {currentStep?.actions?.map((act, i) => (
                     <div key={i} className="flex items-start gap-4 p-4 bg-slate-900/50 rounded-xl border border-slate-700">
                         <div className="p-3 bg-red-500/20 rounded-lg text-red-400 shrink-0">
                             <act.icon size={24} />
                         </div>
                         <div>
                             <h4 className="font-bold text-white text-lg">{act.label}</h4>
                             <p className="text-sm text-slate-400">{act.sub}</p>
                         </div>
                     </div>
                 ))}
                 <Button onClick={() => setStep(0)} variant="secondary" className="w-full mt-8">
                     Back to Selection
                 </Button>
             </div>
          )}
      </Card>
      
      <div className="text-center text-xs text-slate-500 mt-8">
          Disclaimer: This is an advisory tool. Always contact official law enforcement authorities immediately.
      </div>
    </div>
  );
};