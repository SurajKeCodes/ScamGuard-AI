import React, { useState } from 'react';
import { Card, Button, TextArea, FileUpload, Badge } from '../components/UIComponents';
import { analyzeResume, buildResume } from '../services/geminiService';
import { ResumeAnalysisResult, ResumeData, FileData, ResumeTheme } from '../types';
import { FileText, ArrowLeft, Search, AlertTriangle, Briefcase, PenTool, Printer, Linkedin, ExternalLink, Download, LayoutTemplate, Loader } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { ResumeTemplate } from '../components/ResumeTemplate';

export const CareerTools = ({ onBack }: { onBack: () => void }) => {
  const [activeTab, setActiveTab] = useState<'ANALYZE' | 'BUILD'>('ANALYZE');
  
  // Analyze State
  const [jobDesc, setJobDesc] = useState('');
  const [resumeFile, setResumeFile] = useState<FileData | null>(null);
  const [analysisResult, setAnalysisResult] = useState<ResumeAnalysisResult | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  // Build State
  const [buildInput, setBuildInput] = useState('');
  const [generatedResume, setGeneratedResume] = useState<ResumeData | null>(null);
  const [building, setBuilding] = useState(false);
  const [theme, setTheme] = useState<ResumeTheme>('modern');
  const [downloading, setDownloading] = useState(false);

  const handleAnalyze = async () => {
    if (!resumeFile && !jobDesc) return;
    setAnalyzing(true);
    setAnalysisResult(null);
    try {
      const result = await analyzeResume(jobDesc, resumeFile || undefined);
      setAnalysisResult(result);
    } catch (e) {
      console.error(e);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleBuild = async () => {
    if (!buildInput) return;
    setBuilding(true);
    try {
      const result = await buildResume(buildInput);
      setGeneratedResume(result);
    } catch (e) {
      console.error(e);
    } finally {
      setBuilding(false);
    }
  };

  const handleDownloadPDF = async () => {
    if (!generatedResume) return;
    const element = document.getElementById('resume-preview');
    if (!element) {
        alert("Resume preview not found.");
        return;
    }

    setDownloading(true);

    try {
        // 1. Clone the element to manipulate styles without affecting the UI
        const clone = element.cloneNode(true) as HTMLElement;
        
        // 2. Force A4 dimensions and clean styles on the clone
        clone.style.width = '210mm';
        clone.style.minHeight = '297mm';
        clone.style.height = 'auto';
        clone.style.margin = '0';
        clone.style.padding = '40px'; // Internal padding
        clone.style.boxShadow = 'none';
        clone.style.background = 'white';
        clone.style.color = 'black';
        clone.style.borderRadius = '0';
        clone.style.position = 'absolute';
        clone.style.top = '-10000px'; // Hide off-screen
        clone.style.left = '0';
        
        // Remove any 'dark mode' text colors that might have been copied
        const allElements = clone.querySelectorAll('*');
        allElements.forEach((el) => {
            if (el instanceof HTMLElement) {
               el.style.color = 'inherit'; // Let it inherit from the root black
            }
        });

        // 3. Append to body so html2pdf can see it
        document.body.appendChild(clone);

        // 4. Configure html2pdf
        const opt = {
          margin: 0,
          filename: `${generatedResume.fullName.replace(/\s+/g, '_')}_Resume.pdf`,
          image: { type: 'jpeg', quality: 0.98 },
          html2canvas: { 
              scale: 2, // Higher scale for better text quality
              useCORS: true, 
              logging: false,
              windowWidth: 800 // Force canvas width to simulated A4 width
          },
          jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };

        // 5. Generate
        if ((window as any).html2pdf) {
            await (window as any).html2pdf().set(opt).from(clone).save();
        } else {
            alert("PDF library not loaded. Please try printing manually (Ctrl+P).");
            window.print();
        }

        // 6. Cleanup
        document.body.removeChild(clone);

    } catch (e) {
        console.error("PDF Download Error:", e);
        alert("Download failed. Opening print dialog instead.");
        window.print();
    } finally {
        setDownloading(false);
    }
  };

  const handleDownloadJSON = () => {
      if (!generatedResume) return;
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(generatedResume, null, 2));
      const downloadAnchorNode = document.createElement('a');
      downloadAnchorNode.setAttribute("href", dataStr);
      downloadAnchorNode.setAttribute("download", "resume_data.json");
      document.body.appendChild(downloadAnchorNode);
      downloadAnchorNode.click();
      downloadAnchorNode.remove();
  };

  const openSearch = (query: string, site: string) => {
    const q = encodeURIComponent(query);
    const urls: Record<string, string> = {
        linkedin: `https://www.linkedin.com/jobs/search/?keywords=${q}`,
        internshala: `https://internshala.com/internships/keywords-${q}`,
        google: `https://www.google.com/search?q=${q}+jobs`
    };
    window.open(urls[site] || urls.google, '_blank');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-20">
      <div className="flex items-center gap-4 mb-6 no-print">
        <button onClick={onBack} className="p-2 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors">
            <ArrowLeft size={24} />
        </button>
        <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <Briefcase className="text-blue-500" /> Career AI Assistant
            </h2>
            <p className="text-slate-400 text-sm">ATS Resume Scanning & Professional Resume Builder</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-slate-700 pb-1 mb-6 no-print">
          <button 
            onClick={() => setActiveTab('ANALYZE')}
            className={`pb-3 px-4 text-sm font-semibold transition-colors border-b-2 ${activeTab === 'ANALYZE' ? 'border-blue-500 text-blue-400' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
          >
            ATS Resume Scanner
          </button>
          <button 
            onClick={() => setActiveTab('BUILD')}
            className={`pb-3 px-4 text-sm font-semibold transition-colors border-b-2 ${activeTab === 'BUILD' ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
          >
            Resume Builder
          </button>
      </div>

      {activeTab === 'ANALYZE' && (
        <div className="space-y-8 animate-[fadeIn_0.3s_ease-out] no-print">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                    <h3 className="text-lg font-semibold text-slate-100 mb-4 flex items-center gap-2">
                        <FileText size={18} className="text-blue-400" /> Upload Resume
                    </h3>
                    <FileUpload 
                        selectedFile={resumeFile} 
                        onFileSelect={setResumeFile} 
                        accept=".pdf,image/*"
                        label="Upload PDF Resume or Image"
                    />
                </Card>
                <Card>
                     <h3 className="text-lg font-semibold text-slate-100 mb-4 flex items-center gap-2">
                        <Search size={18} className="text-purple-400" /> Target Role (Optional)
                    </h3>
                    <TextArea 
                        placeholder="Paste the Job Description you are applying for..."
                        rows={6}
                        value={jobDesc}
                        onChange={(e) => setJobDesc(e.target.value)}
                    />
                    <Button onClick={handleAnalyze} isLoading={analyzing} disabled={!resumeFile} className="w-full mt-4">
                        Analyze Resume
                    </Button>
                </Card>
            </div>

            {analysisResult && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Score */}
                    <Card className="flex flex-col items-center justify-center p-8">
                        <h3 className="text-slate-400 font-medium mb-4 uppercase tracking-wider text-sm">ATS Score</h3>
                        <div className="h-40 w-full relative flex items-center justify-center">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={[{ value: analysisResult.atsScore }, { value: 100 - analysisResult.atsScore }]}
                                        cx="50%" cy="50%" innerRadius={60} outerRadius={80} startAngle={90} endAngle={-270}
                                        dataKey="value" stroke="none"
                                    >
                                        <Cell fill={analysisResult.atsScore > 75 ? '#10b981' : analysisResult.atsScore > 50 ? '#f59e0b' : '#ef4444'} />
                                        <Cell fill="#334155" />
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-4xl font-bold text-white">{analysisResult.atsScore}</span>
                            </div>
                        </div>
                    </Card>

                    {/* Details */}
                    <Card className="md:col-span-2 space-y-4">
                         <h3 className="text-xl font-bold text-white mb-2">Analysis Report</h3>
                         <div className="flex flex-wrap gap-2 mb-4">
                             {analysisResult.missingKeywords.map(kw => (
                                 <Badge key={kw} color="red">Missing: {kw}</Badge>
                             ))}
                         </div>
                         <div className="space-y-3">
                             {analysisResult.improvements.map((imp, i) => (
                                 <div key={i} className="flex items-start gap-2 text-sm text-slate-300">
                                     <AlertTriangle size={14} className="text-amber-500 mt-1 shrink-0" />
                                     {imp}
                                 </div>
                             ))}
                         </div>
                    </Card>

                    {/* Job Finder */}
                    <Card className="md:col-span-3 bg-gradient-to-r from-slate-900 to-blue-900/20">
                         <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                             <Briefcase className="text-blue-400" /> Recommended Job Searches
                         </h3>
                         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                             {analysisResult.searchQueries.map((q, i) => (
                                 <div key={i} className="bg-slate-900/80 p-4 rounded-lg border border-slate-700">
                                     <p className="text-sm font-medium text-slate-300 mb-3 truncate">"{q}"</p>
                                     <div className="flex gap-2">
                                         <button onClick={() => openSearch(q, 'linkedin')} className="flex-1 py-1.5 rounded bg-[#0077b5]/20 text-[#0077b5] border border-[#0077b5]/30 text-xs font-bold hover:bg-[#0077b5]/30 flex items-center justify-center gap-1">
                                             <Linkedin size={12} /> LinkedIn
                                         </button>
                                         <button onClick={() => openSearch(q, 'internshala')} className="flex-1 py-1.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/30 text-xs font-bold hover:bg-blue-500/20 flex items-center justify-center gap-1">
                                             <ExternalLink size={12} /> Internshala
                                         </button>
                                     </div>
                                 </div>
                             ))}
                         </div>
                    </Card>
                </div>
            )}
        </div>
      )}

      {activeTab === 'BUILD' && (
         <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 animate-[fadeIn_0.3s_ease-out]">
             {/* Input Section */}
             <div className="space-y-6 no-print">
                 <Card>
                     <h3 className="text-lg font-semibold text-slate-100 mb-2 flex items-center gap-2">
                        <PenTool size={18} className="text-emerald-400" /> 1. Input Details
                     </h3>
                     <p className="text-xs text-slate-500 mb-4">
                         Provide your information below. Be descriptive about your projects and experience.
                     </p>
                     <TextArea 
                        placeholder="Name: Jane Doe&#10;Email: jane@example.com&#10;Experience: Senior Dev at Google (2020-Present) - Led team of 5...&#10;Education: MIT CS Degree...&#10;Skills: React, Node.js..."
                        rows={12}
                        value={buildInput}
                        onChange={(e) => setBuildInput(e.target.value)}
                        className="font-mono text-sm"
                     />
                     <Button onClick={handleBuild} isLoading={building} disabled={!buildInput} variant="glow" className="w-full mt-4">
                         Generate Resume
                     </Button>
                 </Card>

                 {generatedResume && (
                    <Card className="bg-emerald-900/20 border-emerald-500/30 space-y-4">
                        <h4 className="text-emerald-400 font-bold flex items-center gap-2">
                            <Printer size={16} /> Export Options
                        </h4>
                        
                        <div>
                             <label className="text-xs text-slate-400 uppercase font-bold mb-2 block">Select Theme</label>
                             <div className="flex gap-2">
                                 {(['modern', 'classic', 'minimal'] as ResumeTheme[]).map((t) => (
                                     <button
                                        key={t}
                                        onClick={() => setTheme(t)}
                                        className={`px-3 py-1.5 rounded text-sm capitalize border ${theme === t ? 'bg-emerald-500 text-white border-emerald-500' : 'bg-slate-800 text-slate-400 border-slate-700'}`}
                                     >
                                         {t}
                                     </button>
                                 ))}
                             </div>
                        </div>

                        <div className="flex gap-3">
                            <Button onClick={handleDownloadPDF} isLoading={downloading} variant="primary" className="flex-1">
                                {downloading ? 'Generating PDF...' : 'Download / Print PDF'}
                            </Button>
                            <Button onClick={handleDownloadJSON} variant="secondary" className="flex-1">
                                <Download size={16} /> JSON Backup
                            </Button>
                        </div>
                    </Card>
                 )}
             </div>

             {/* Preview Section */}
             <div className="space-y-6">
                 {generatedResume ? (
                     <div className="relative group">
                        <div className="bg-slate-800 p-2 rounded-t-lg text-center text-xs text-slate-400 no-print flex justify-between px-4">
                            <span>A4 Preview</span>
                            <span>Theme: {theme}</span>
                        </div>
                        {/* Wrapper for on-screen display with scroll and shadow */}
                        <div className="overflow-auto max-h-[800px] border border-slate-700 rounded-b-lg shadow-2xl bg-slate-500/50 p-4">
                            <ResumeTemplate data={generatedResume} theme={theme} id="resume-preview" />
                        </div>
                     </div>
                 ) : (
                     <div className="h-full min-h-[500px] flex flex-col items-center justify-center border-2 border-dashed border-slate-800 rounded-xl p-8 text-slate-600 bg-slate-900/50">
                         <div className="p-4 bg-slate-800 rounded-full mb-4">
                            <LayoutTemplate size={48} className="opacity-50 text-slate-400" />
                         </div>
                         <p className="font-medium">AI Resume Preview</p>
                         <p className="text-sm text-slate-500 mt-2 text-center max-w-xs">
                             Fill in your details on the left and click Generate to see the magic.
                         </p>
                     </div>
                 )}
             </div>
         </div>
      )}
    </div>
  );
};