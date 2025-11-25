import React from 'react';
import { AnalysisResult, RiskLevel } from '../types';
import { Card, Badge } from './UIComponents';
import { AlertTriangle, CheckCircle, ShieldAlert, ShieldCheck } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface ResultDisplayProps {
  result: AnalysisResult;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
  const getRiskColor = (level: RiskLevel) => {
    switch(level) {
      case RiskLevel.SAFE: return '#10b981'; // Emerald 500
      case RiskLevel.SUSPICIOUS: return '#f59e0b'; // Amber 500
      case RiskLevel.DANGER: return '#ef4444'; // Red 500
      default: return '#3b82f6';
    }
  };

  const data = [
    { name: 'Risk', value: result.riskScore },
    { name: 'Safety', value: 100 - result.riskScore },
  ];
  
  const riskColor = getRiskColor(result.riskLevel);
  const chartColors = [riskColor, '#334155']; // Risk color vs Slate 700

  return (
    <div className="space-y-6 animate-[fadeIn_0.5s_ease-out]">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Score Card */}
        <Card className="flex flex-col items-center justify-center p-8">
            <h3 className="text-slate-400 font-medium mb-4 uppercase tracking-wider text-sm">Risk Score</h3>
            <div className="h-40 w-full relative flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            startAngle={90}
                            endAngle={-270}
                            dataKey="value"
                            stroke="none"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={chartColors[index]} />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-4xl font-bold text-white">{result.riskScore}%</span>
                    <span className="text-xs text-slate-500 mt-1">Risk</span>
                </div>
            </div>
            <div className={`mt-4 flex items-center gap-2 text-lg font-bold`} style={{ color: riskColor }}>
                {result.riskLevel === RiskLevel.DANGER && <ShieldAlert size={24}/>}
                {result.riskLevel === RiskLevel.SUSPICIOUS && <AlertTriangle size={24}/>}
                {result.riskLevel === RiskLevel.SAFE && <ShieldCheck size={24}/>}
                {result.verdict}
            </div>
        </Card>

        {/* Details Card */}
        <Card className="md:col-span-2 space-y-6">
            <div>
                <h3 className="text-slate-100 font-semibold text-lg mb-2 flex items-center gap-2">
                    <span className="text-blue-500">AI Analysis</span> Details
                </h3>
                <p className="text-slate-300 leading-relaxed">{result.advice}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                    <h4 className="text-red-400 font-medium mb-3 flex items-center gap-2">
                        <AlertTriangle size={16} /> Red Flags
                    </h4>
                    <ul className="space-y-2">
                        {result.redFlags.length > 0 ? (
                            result.redFlags.map((flag, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm text-slate-400 bg-red-500/5 p-2 rounded border border-red-500/10">
                                    <span className="mt-1 block h-1.5 w-1.5 rounded-full bg-red-500 flex-shrink-0"></span>
                                    {flag}
                                </li>
                            ))
                        ) : (
                            <li className="text-sm text-slate-500 italic">No specific red flags detected.</li>
                        )}
                    </ul>
                </div>
                
                <div>
                    <h4 className="text-emerald-400 font-medium mb-3 flex items-center gap-2">
                         <CheckCircle size={16} /> Safe Indicators
                    </h4>
                    <ul className="space-y-2">
                        {result.safePoints && result.safePoints.length > 0 ? (
                            result.safePoints.map((point, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm text-slate-400 bg-emerald-500/5 p-2 rounded border border-emerald-500/10">
                                    <span className="mt-1 block h-1.5 w-1.5 rounded-full bg-emerald-500 flex-shrink-0"></span>
                                    {point}
                                </li>
                            ))
                        ) : (
                            <li className="text-sm text-slate-500 italic">No specific safe indicators noted.</li>
                        )}
                    </ul>
                </div>
            </div>
        </Card>
      </div>
    </div>
  );
};
