import React, { useState } from 'react';
import { Card, Button, TextArea, FileUpload, Badge } from '../components/UIComponents';
import { ResultDisplay } from '../components/ResultDisplay';
import { analyzeContent } from '../services/geminiService';
import { AnalysisType, AnalysisResult, FileData } from '../types';
import { Briefcase, ArrowLeft, Search, PlusCircle, FileText } from 'lucide-react';

export const JobScanner = ({ onBack }: { onBack: () => void }) => {
  const [input, setInput] = useState('');
  const [jdFile, setJdFile] = useState<FileData | null>(null);
  const [offerFile, setOfferFile] = useState<FileData | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleScan = async () => {
    // Need at least one input
    if (!input.trim() && !jdFile && !offerFile) return;
    
    setLoading(true);
    setResult(null);
    try {
      // Collect all files
      const files: FileData[] = [];
      if (jdFile) files.push(jdFile);
      if (offerFile) files.push(offerFile);

      // We append a note to the input text if a JD file is attached, to guide the AI
      let promptText = input;
      if (jdFile && !input) promptText += " [Note: Job Description attached as file]";
      if (offerFile) promptText += " [Note: Offer Letter attached as file]";

      const data = await analyzeContent(promptText, AnalysisType.JOB, files.length > 0 ? files : undefined);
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
                <Briefcase className="text-blue-500" /> Job Scanner
            </h2>
            <p className="text-slate-400 text-sm">Analyze offer letters and job descriptions for inconsistencies.</p>
        </div>
      </div>

      <div className="bg-blue-900/10 border border-blue-500/20 p-4 rounded-xl text-blue-200 text-sm mb-6">
          <strong>Tip:</strong> For best results, provide BOTH the Job Description (via text or file) and the Offer Letter (screenshot). The AI will cross-reference them to find discrepancies.
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-6">
            <Card className="h-full">
                <h3 className="text-slate-300 text-sm font-semibold mb-3 uppercase tracking-wider flex items-center justify-between">
                    1. Job Description Source
                    <Badge color="blue">Required</Badge>
                </h3>
                <p className="text-xs text-slate-500 mb-2">Paste the text OR upload the JD file.</p>
                
                <TextArea 
                    placeholder="Paste the full job description or the email body here..." 
                    rows={6}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="font-mono text-sm mb-4"
                />
                
                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-slate-700"></div>
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-slate-900 px-2 text-slate-500">OR</span>
                    </div>
                </div>

                <div className="mt-4">
                     <FileUpload 
                        selectedFile={jdFile}
                        onFileSelect={setJdFile}
                        accept=".pdf,image/*"
                        label="Upload JD File (PDF/Img)"
                    />
                </div>
            </Card>
        </div>

        <div className="space-y-6">
            <Card className="h-full flex flex-col">
                <h3 className="text-slate-300 text-sm font-semibold mb-3 uppercase tracking-wider flex items-center justify-between">
                    2. Offer Letter / Chat Proof
                    <Badge color="purple">Evidence</Badge>
                </h3>
                <div className="flex-1">
                    <FileUpload 
                        selectedFile={offerFile}
                        onFileSelect={setOfferFile}
                        label="Upload Offer Letter or Chat"
                    />
                    <p className="text-xs text-slate-500 mt-3 text-center">
                        Upload screenshots of WhatsApp chats, Offer Letters (PDF/Img), or Telegram messages.
                    </p>
                </div>
            </Card>

            <Button 
                onClick={handleScan} 
                isLoading={loading} 
                disabled={!input.trim() && !jdFile && !offerFile} 
                className="w-full py-4 text-lg shadow-xl"
            >
                <Search size={20} /> Analyze & Cross-Check
            </Button>
        </div>
      </div>

      {result && (
          <div id="results">
              <ResultDisplay result={result} />
          </div>
      )}
    </div>
  );
};