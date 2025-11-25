import React, { useState } from 'react';
import { Card, Button, TextArea, Input, Badge, FileUpload } from '../components/UIComponents';
import { ResultDisplay } from '../components/ResultDisplay';
import { analyzeContent } from '../services/geminiService';
import { AnalysisType, AnalysisResult, PaymentValidationResult, FileData } from '../types';
import { validateCreditCard, validateUPI } from '../utils/validators';
import { CreditCard, ArrowLeft, Shield, AlertCircle, CheckCircle, ScanLine } from 'lucide-react';

export const PaymentScanner = ({ onBack }: { onBack: () => void }) => {
  const [mode, setMode] = useState<'UPI' | 'CC'>('UPI');
  const [identifier, setIdentifier] = useState('');
  const [context, setContext] = useState('');
  const [fileData, setFileData] = useState<FileData | null>(null);
  
  const [validationResult, setValidationResult] = useState<PaymentValidationResult | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleValidation = () => {
    let res: PaymentValidationResult;
    if (mode === 'UPI') {
      res = validateUPI(identifier);
    } else {
      res = validateCreditCard(identifier);
    }
    setValidationResult(res);
  };

  const handleAnalyze = async () => {
    if (!context.trim() && !fileData) return;
    setLoading(true);
    setAnalysisResult(null);
    try {
      const data = await analyzeContent(context, AnalysisType.PAYMENT_CONTEXT, fileData || undefined);
      setAnalysisResult(data);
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
                <CreditCard className="text-emerald-500" /> Payment Intel
            </h2>
            <p className="text-slate-400 text-sm">Validate payment details and analyze transaction safety.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: Format Validation */}
        <Card className="h-fit">
            <h3 className="text-lg font-semibold text-slate-100 mb-4 flex items-center gap-2">
                <ScanLine size={18} className="text-blue-400" /> ID Validator
            </h3>
            <div className="flex gap-2 mb-4 bg-slate-950 p-1 rounded-lg border border-slate-800">
                <button 
                    onClick={() => { setMode('UPI'); setValidationResult(null); setIdentifier(''); }}
                    className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${mode === 'UPI' ? 'bg-slate-800 text-white shadow' : 'text-slate-500 hover:text-slate-300'}`}
                >
                    UPI ID
                </button>
                <button 
                    onClick={() => { setMode('CC'); setValidationResult(null); setIdentifier(''); }}
                    className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${mode === 'CC' ? 'bg-slate-800 text-white shadow' : 'text-slate-500 hover:text-slate-300'}`}
                >
                    Credit Card
                </button>
            </div>

            <div className="space-y-4">
                <Input 
                    placeholder={mode === 'UPI' ? 'e.g., merchant@okhdfcbank' : '0000 0000 0000 0000'}
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    maxLength={mode === 'CC' ? 19 : undefined}
                />
                <Button onClick={handleValidation} variant="secondary" className="w-full" disabled={!identifier}>
                    Check Validity
                </Button>
            </div>

            {validationResult && (
                <div className={`mt-6 p-4 rounded-lg border backdrop-blur-md ${validationResult.isValidFormat ? 'bg-emerald-500/10 border-emerald-500/20' : 'bg-red-500/10 border-red-500/20'}`}>
                    <div className="flex items-start gap-3">
                        {validationResult.isValidFormat ? <CheckCircle className="text-emerald-500 shrink-0" /> : <AlertCircle className="text-red-500 shrink-0" />}
                        <div>
                            <h4 className={`font-bold ${validationResult.isValidFormat ? 'text-emerald-400' : 'text-red-400'}`}>
                                {validationResult.isValidFormat ? 'Valid Format' : 'Invalid Format'}
                            </h4>
                            <p className="text-sm text-slate-400 mt-1">
                                {validationResult.error || `Valid ${validationResult.provider || ''} ${mode === 'UPI' ? 'ID' : 'Card'} structure.`}
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </Card>

        {/* Right Column: Context Analysis */}
        <div className="space-y-6">
            <Card className="h-fit">
                <h3 className="text-lg font-semibold text-slate-100 mb-4 flex items-center gap-2">
                    <Shield size={18} className="text-emerald-400" /> Scam Detector
                </h3>
                <div className="space-y-4">
                    <div>
                        <label className="text-xs text-slate-400 uppercase font-bold mb-2 block">Upload Proof (Screenshot/QR)</label>
                        <FileUpload onFileSelect={setFileData} selectedFile={fileData} />
                    </div>
                    <div>
                        <label className="text-xs text-slate-400 uppercase font-bold mb-2 block">Context (Optional)</label>
                        <TextArea 
                            placeholder="Why are you paying? e.g. 'Processing fee for a lottery win'..."
                            rows={3}
                            value={context}
                            onChange={(e) => setContext(e.target.value)}
                        />
                    </div>
                    <Button onClick={handleAnalyze} isLoading={loading} disabled={!context.trim() && !fileData} variant="glow" className="w-full">
                        Analyze Transaction Risk
                    </Button>
                </div>
            </Card>
        </div>
      </div>

      {analysisResult && <ResultDisplay result={analysisResult} />}
    </div>
  );
};