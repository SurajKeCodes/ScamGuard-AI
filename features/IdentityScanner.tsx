import React, { useState } from 'react';
import { Card, Button, TextArea, FileUpload, Badge } from '../components/UIComponents';
import { ResultDisplay } from '../components/ResultDisplay';
import { analyzeContent } from '../services/geminiService';
import { AnalysisType, AnalysisResult, FileData } from '../types';
import { UserCheck, ArrowLeft, Search } from 'lucide-react';

export const IdentityScanner = ({ onBack }: { onBack: () => void }) => {
  const [input, setInput] = useState('');
  const [fileData, setFileData] = useState<FileData | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleScan = async () => {
    if (!input.trim() && !fileData) return;
    setLoading(true);
    setResult(null);
    try {
      const data = await analyzeContent(input, AnalysisType.IDENTITY, fileData || undefined);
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
                <UserCheck className="text-amber-500" /> Identity & Profile Check
            </h2>
            <p className="text-slate-400 text-sm">Detect bots, catfish, and social engineering attempts.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <div className="space-y-6">
             <Card>
                <div className="mb-4">
                    <h3 className="text-slate-100 font-semibold mb-2">Profile / Bio Analysis</h3>
                    <p className="text-xs text-slate-500 mb-3">Paste the bio, 'About Me', or initial messages.</p>
                    <TextArea 
                        placeholder="e.g. 'Single, looking for true love. I work on an oil rig. Can you send me a gift card?'" 
                        rows={6}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />
                </div>
             </Card>
             <Card>
                 <div className="mb-2">
                    <h3 className="text-slate-100 font-semibold mb-2">Profile Image / Screenshot</h3>
                    <FileUpload selectedFile={fileData} onFileSelect={setFileData} />
                 </div>
             </Card>
         </div>

         <div className="flex flex-col justify-center">
             <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 space-y-4">
                 <h3 className="text-amber-400 font-bold uppercase tracking-wider text-sm">What we look for</h3>
                 <ul className="space-y-3 text-slate-300 text-sm">
                     <li className="flex items-start gap-2">
                        <span className="text-amber-500">•</span> Love Bombing / Fast romance
                     </li>
                     <li className="flex items-start gap-2">
                        <span className="text-amber-500">•</span> Stolen stock photos (AI analysis)
                     </li>
                     <li className="flex items-start gap-2">
                        <span className="text-amber-500">•</span> Crypto/Investment scams
                     </li>
                     <li className="flex items-start gap-2">
                        <span className="text-amber-500">•</span> Inconsistent stories
                     </li>
                 </ul>
                 <Button 
                    onClick={handleScan} 
                    isLoading={loading} 
                    disabled={!input.trim() && !fileData} 
                    className="w-full mt-4 bg-amber-600 hover:bg-amber-500 text-white shadow-amber-500/20"
                >
                    <Search size={18} /> Analyze Profile
                </Button>
             </div>
         </div>
      </div>

      {result && <ResultDisplay result={result} />}
    </div>
  );
};