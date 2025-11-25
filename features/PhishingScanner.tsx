import React, { useState } from 'react';
import { Card, Button, TextArea, FileUpload, Badge } from '../components/UIComponents';
import { ResultDisplay } from '../components/ResultDisplay';
import { analyzeContent } from '../services/geminiService';
import { AnalysisType, AnalysisResult, FileData } from '../types';
import { Link as LinkIcon, ArrowLeft, Globe } from 'lucide-react';

export const PhishingScanner = ({ onBack }: { onBack: () => void }) => {
  const [input, setInput] = useState('');
  const [fileData, setFileData] = useState<FileData | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleScan = async () => {
    if (!input.trim() && !fileData) return;
    setLoading(true);
    setResult(null);
    try {
      const data = await analyzeContent(input, AnalysisType.PHISHING, fileData || undefined);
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
                <LinkIcon className="text-purple-500" /> Phishing Guard
            </h2>
            <p className="text-slate-400 text-sm">Analyze URLs, SMS texts, or screenshots of emails.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            <Card>
                <div className="flex justify-between items-center mb-3">
                    <h3 className="text-slate-300 text-sm font-semibold uppercase tracking-wider">Suspicious Content</h3>
                    <Badge color="purple">Text / URL</Badge>
                </div>
                <TextArea 
                    placeholder="Paste the URL (e.g., http://secure-bank.xyz) or the message content here..." 
                    rows={6}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="font-mono text-sm"
                />
            </Card>
          </div>

          <div className="space-y-6">
             <Card>
                <div className="flex justify-between items-center mb-3">
                    <h3 className="text-slate-300 text-sm font-semibold uppercase tracking-wider">Screenshot</h3>
                    <Badge color="blue">Visual</Badge>
                </div>
                <FileUpload 
                    selectedFile={fileData}
                    onFileSelect={setFileData}
                />
             </Card>
             <Button 
                onClick={handleScan} 
                isLoading={loading} 
                disabled={!input.trim() && !fileData} 
                variant="glow"
                className="w-full py-4 text-lg shadow-purple-500/20"
             >
                <Globe size={20} /> Scan Threat
            </Button>
          </div>
      </div>

      {result && <ResultDisplay result={result} />}
    </div>
  );
};