import React, { useState } from 'react';
import { Card, Button, FileUpload, Badge } from '../components/UIComponents';
import { ResultDisplay } from '../components/ResultDisplay';
import { analyzeContent } from '../services/geminiService';
import { AnalysisType, AnalysisResult, FileData } from '../types';
import { Mic, ArrowLeft, Volume2, Waves } from 'lucide-react';

export const AudioScanner = ({ onBack }: { onBack: () => void }) => {
  const [fileData, setFileData] = useState<FileData | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleScan = async () => {
    if (!fileData) return;
    setLoading(true);
    setResult(null);
    try {
      const data = await analyzeContent("Please listen to this audio file and detect if it is a scam.", AnalysisType.AUDIO_ANALYSIS, fileData);
      setResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20">
      <div className="flex items-center gap-4 mb-6">
        <button onClick={onBack} className="p-2 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors">
            <ArrowLeft size={24} />
        </button>
        <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <Mic className="text-rose-500" /> Voice Shield (Deepfake Detector)
            </h2>
            <p className="text-slate-400 text-sm">Analyze audio recordings for 'Hi Mum' scams, Digital Arrest threats, and AI voices.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
            <Card className="h-full flex flex-col justify-center items-center text-center p-8 bg-gradient-to-b from-slate-900 to-rose-950/20 border-rose-500/20">
                <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-6 transition-all duration-1000 ${loading ? 'bg-rose-500/20 animate-pulse shadow-[0_0_50px_rgba(244,63,94,0.4)]' : 'bg-slate-800'}`}>
                    {loading ? <Waves size={40} className="text-rose-400 animate-bounce" /> : <Volume2 size={40} className="text-slate-400" />}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Upload Audio Proof</h3>
                <p className="text-slate-400 text-sm mb-6 max-w-xs mx-auto">
                    Supported formats: MP3, WAV. Upload call recordings or voice notes from WhatsApp/Telegram.
                </p>
                <div className="w-full">
                     <FileUpload 
                        selectedFile={fileData} 
                        onFileSelect={setFileData} 
                        accept="audio/*"
                        label="Upload Audio File"
                    />
                </div>
                <Button 
                    onClick={handleScan} 
                    isLoading={loading} 
                    disabled={!fileData} 
                    className="w-full mt-6 bg-rose-600 hover:bg-rose-500 text-white shadow-[0_0_20px_rgba(225,29,72,0.3)]"
                >
                    Analyze Voice Pattern
                </Button>
            </Card>
        </div>

        <div className="space-y-6">
             <Card>
                 <h3 className="text-slate-100 font-semibold mb-4 border-b border-slate-700 pb-2">Common Audio Scams</h3>
                 <ul className="space-y-4">
                     <li className="flex gap-3">
                         <Badge color="red">Digital Arrest</Badge>
                         <p className="text-xs text-slate-400">Scammers pretend to be Police/Customs, claiming you sent illegal goods. High urgency.</p>
                     </li>
                     <li className="flex gap-3">
                         <Badge color="purple">Hi Mum</Badge>
                         <p className="text-xs text-slate-400">"Hi Mum, lost my phone." Impersonating children to ask for urgent bill payments.</p>
                     </li>
                     <li className="flex gap-3">
                         <Badge color="blue">AI Voice</Badge>
                         <p className="text-xs text-slate-400">Cloning a relative's voice using AI to ask for money. Listen for robotic artifacts.</p>
                     </li>
                 </ul>
             </Card>
        </div>
      </div>

      {result && <ResultDisplay result={result} />}
    </div>
  );
};