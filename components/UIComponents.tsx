import React, { useRef } from 'react';
import { Upload, X, Image as ImageIcon, FileText, Music } from 'lucide-react';
import { FileData } from '../types';

// --- Card ---
export interface CardProps {
  children?: React.ReactNode;
  className?: string;
}

export const Card = ({ children, className = "" }: CardProps) => (
  <div className={`bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 shadow-xl ${className}`}>
    {children}
  </div>
);

// --- Button ---
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'glow';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', isLoading, className = "", ...props }) => {
  const baseStyle = "px-6 py-2.5 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-95";
  
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] border border-blue-500/50",
    secondary: "bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-600",
    danger: "bg-red-600 hover:bg-red-500 text-white shadow-[0_0_20px_rgba(220,38,38,0.3)] border border-red-500/50",
    ghost: "bg-transparent hover:bg-slate-800 text-slate-400 hover:text-white",
    glow: "bg-emerald-600 hover:bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] border border-emerald-500/50"
  };

  return (
    <button 
      className={`${baseStyle} ${variants[variant]} ${className}`} 
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading && (
        <svg className="animate-spin h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}
      {children}
    </button>
  );
};

// --- Input / Textarea ---
export const Input = (props: React.InputHTMLAttributes<HTMLInputElement>) => (
  <input 
    className="w-full bg-slate-950/50 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 placeholder-slate-600 transition-all"
    {...props}
  />
);

export const TextArea = (props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <textarea 
    className="w-full bg-slate-950/50 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 placeholder-slate-600 transition-all resize-none"
    {...props}
  />
);

// --- Badge ---
export interface BadgeProps {
  children?: React.ReactNode;
  color?: 'blue' | 'red' | 'green' | 'yellow' | 'purple' | 'slate';
}

export const Badge: React.FC<BadgeProps> = ({ children, color = 'blue' }) => {
  const colors = {
    blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20 shadow-[0_0_10px_rgba(59,130,246,0.1)]',
    red: 'bg-red-500/10 text-red-400 border-red-500/20 shadow-[0_0_10px_rgba(239,68,68,0.1)]',
    green: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.1)]',
    yellow: 'bg-amber-500/10 text-amber-400 border-amber-500/20 shadow-[0_0_10px_rgba(245,158,11,0.1)]',
    purple: 'bg-purple-500/10 text-purple-400 border-purple-500/20 shadow-[0_0_10px_rgba(168,85,247,0.1)]',
    slate: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
  };
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold border tracking-wide uppercase ${colors[color]}`}>
      {children}
    </span>
  );
};

// --- File Upload ---
export interface FileUploadProps {
  onFileSelect: (file: FileData | null) => void;
  selectedFile: FileData | null;
  accept?: string;
  label?: string;
}

export const FileUpload = ({ onFileSelect, selectedFile, accept = "image/*", label = "Click to upload screenshot" }: FileUploadProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        // Split metadata from data
        const base64Data = base64String.split(',')[1];
        onFileSelect({
            data: base64Data,
            mimeType: file.type
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const clearFile = () => {
    onFileSelect(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const isPDF = selectedFile?.mimeType === 'application/pdf';
  const isAudio = selectedFile?.mimeType.startsWith('audio/');

  return (
    <div className="w-full">
      <input 
        type="file" 
        ref={fileInputRef}
        onChange={handleFileChange} 
        accept={accept} 
        className="hidden" 
      />
      
      {!selectedFile ? (
        <div 
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-slate-700 hover:border-blue-500/50 hover:bg-slate-800/50 rounded-xl p-8 cursor-pointer transition-all duration-300 group text-center"
        >
          <div className="bg-slate-800 p-3 rounded-full w-fit mx-auto mb-3 group-hover:scale-110 transition-transform">
            <Upload className="text-slate-400 group-hover:text-blue-400" size={24} />
          </div>
          <p className="text-slate-300 font-medium">{label}</p>
          <p className="text-xs text-slate-500 mt-1">
              {accept.includes('audio') ? 'Supports MP3, WAV' : 'Supports Images & PDF'}
          </p>
        </div>
      ) : (
        <div className="relative rounded-xl overflow-hidden border border-slate-700 group bg-slate-900">
            {isPDF ? (
                <div className="h-48 flex flex-col items-center justify-center text-slate-400 gap-2">
                    <FileText size={48} className="text-red-400"/>
                    <span className="text-sm font-medium">PDF Document Attached</span>
                </div>
            ) : isAudio ? (
                <div className="h-48 flex flex-col items-center justify-center text-slate-400 gap-2">
                    <Music size={48} className="text-pink-400 animate-pulse"/>
                    <span className="text-sm font-medium">Audio File Attached</span>
                </div>
            ) : (
                <img 
                    src={`data:${selectedFile.mimeType};base64,${selectedFile.data}`} 
                    alt="Preview" 
                    className="w-full h-48 object-cover opacity-80 group-hover:opacity-100 transition-opacity" 
                />
            )}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-3 left-3 flex items-center gap-2 text-white text-sm font-medium">
             {isPDF ? <FileText size={16} /> : isAudio ? <Music size={16} /> : <ImageIcon size={16} />} 
             {isPDF ? 'Resume.pdf' : isAudio ? 'Audio Clip' : 'Image attached'}
          </div>
          <button 
            onClick={clearFile}
            className="absolute top-2 right-2 p-1.5 bg-slate-900/80 rounded-full text-slate-400 hover:text-white hover:bg-red-500/80 transition-all z-10"
          >
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  );
};