import React, { useState } from 'react';
import { Card, Button, Badge } from '../components/UIComponents';
import { Shield, ArrowLeft, Trophy, CheckCircle, XCircle, Brain } from 'lucide-react';
import { QuizQuestion } from '../types';

const questions: QuizQuestion[] = [
    {
        id: 1,
        question: "You receive a message: 'Hi Mum, lost my phone, this is my new number. Can you pay a bill for me?' What is this?",
        options: [
            "A legitimate emergency",
            "The 'Hi Mum' social engineering scam",
            "A network provider error"
        ],
        correctIndex: 1,
        explanation: "This is a classic impersonation scam. Always verify by calling the original number or asking a personal question only they would know."
    },
    {
        id: 2,
        question: "A recruiter offers you a job instantly without an interview, but asks you to pay for 'training materials' first.",
        options: [
            "Great opportunity, accept immediately",
            "Standard corporate procedure",
            "Fake Job Scam (Advance Fee Fraud)"
        ],
        correctIndex: 2,
        explanation: "Legitimate companies never ask you to pay money to get a job. This is an Advance Fee fraud."
    },
    {
        id: 3,
        question: "You see a URL: 'http://secure-login-hdfc-bank-verify.net'. Is it safe?",
        options: [
            "Yes, it says 'secure' and 'hdfc'",
            "No, the domain is NOT hdfcbank.com",
            "Maybe, if it has a padlock icon"
        ],
        correctIndex: 1,
        explanation: "Scammers use long, hyphenated domains to look real. Always check the root domain (e.g., hdfcbank.com)."
    },
    {
        id: 4,
        question: "What is 'Digital Arrest'?",
        options: [
            "A new police app",
            "A scam where fraudsters pretend to be police on video calls",
            "A type of computer virus"
        ],
        correctIndex: 1,
        explanation: "Digital Arrest is a trend where scammers impersonate law enforcement on Skype/WhatsApp to extort money due to 'illegal packages'."
    }
];

export const ScamAcademy = ({ onBack }: { onBack: () => void }) => {
    const [currentQ, setCurrentQ] = useState(0);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [isAnswered, setIsAnswered] = useState(false);

    const handleAnswer = (index: number) => {
        setSelectedOption(index);
        setIsAnswered(true);
        if (index === questions[currentQ].correctIndex) {
            setScore(score + 1);
        }
    };

    const nextQuestion = () => {
        if (currentQ < questions.length - 1) {
            setCurrentQ(currentQ + 1);
            setSelectedOption(null);
            setIsAnswered(false);
        } else {
            setShowResult(true);
        }
    };

    const reset = () => {
        setCurrentQ(0);
        setScore(0);
        setShowResult(false);
        setSelectedOption(null);
        setIsAnswered(false);
    };

    return (
        <div className="max-w-3xl mx-auto space-y-6 pb-20">
            <div className="flex items-center gap-4 mb-6">
                <button onClick={onBack} className="p-2 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors">
                    <ArrowLeft size={24} />
                </button>
                <div>
                    <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                        <Brain className="text-pink-500" /> Scam Academy
                    </h2>
                    <p className="text-slate-400 text-sm">Train your brain to spot fraud before it happens.</p>
                </div>
            </div>

            {!showResult ? (
                <Card className="min-h-[400px] flex flex-col justify-between p-8">
                    <div>
                        <div className="flex justify-between items-center mb-6">
                            <Badge color="purple">Question {currentQ + 1} / {questions.length}</Badge>
                            <span className="text-slate-500 text-sm">Score: {score}</span>
                        </div>
                        
                        <h3 className="text-xl font-bold text-white mb-8 leading-relaxed">
                            {questions[currentQ].question}
                        </h3>

                        <div className="space-y-3">
                            {questions[currentQ].options.map((option, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => !isAnswered && handleAnswer(idx)}
                                    disabled={isAnswered}
                                    className={`w-full text-left p-4 rounded-xl border transition-all ${
                                        isAnswered 
                                            ? idx === questions[currentQ].correctIndex 
                                                ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
                                                : idx === selectedOption 
                                                    ? 'bg-red-500/20 border-red-500 text-red-300'
                                                    : 'bg-slate-900 border-slate-700 opacity-50'
                                            : 'bg-slate-900 border-slate-700 hover:bg-slate-800 hover:border-blue-500'
                                    }`}
                                >
                                    <div className="flex items-center justify-between">
                                        <span>{option}</span>
                                        {isAnswered && idx === questions[currentQ].correctIndex && <CheckCircle size={20} className="text-emerald-500"/>}
                                        {isAnswered && idx === selectedOption && idx !== questions[currentQ].correctIndex && <XCircle size={20} className="text-red-500"/>}
                                    </div>
                                </button>
                            ))}
                        </div>

                        {isAnswered && (
                            <div className="mt-6 bg-blue-500/10 border border-blue-500/20 p-4 rounded-lg text-sm text-blue-200 animate-[fadeIn_0.3s_ease-out]">
                                <span className="font-bold block mb-1">💡 Expert Note:</span>
                                {questions[currentQ].explanation}
                            </div>
                        )}
                    </div>

                    {isAnswered && (
                        <div className="mt-8 flex justify-end">
                            <Button onClick={nextQuestion} variant="glow">
                                {currentQ === questions.length - 1 ? "Finish Quiz" : "Next Question"}
                            </Button>
                        </div>
                    )}
                </Card>
            ) : (
                <Card className="text-center py-16">
                    <div className="bg-slate-800 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Trophy size={48} className="text-yellow-400" />
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-2">Quiz Completed!</h3>
                    <p className="text-slate-400 mb-8">You scored {score} out of {questions.length}</p>
                    
                    <div className="max-w-xs mx-auto space-y-4">
                        <div className="w-full bg-slate-800 rounded-full h-4 overflow-hidden">
                            <div 
                                className="bg-gradient-to-r from-blue-500 to-purple-500 h-full transition-all duration-1000" 
                                style={{ width: `${(score / questions.length) * 100}%` }}
                            ></div>
                        </div>
                        
                        <Button onClick={reset} variant="primary" className="w-full">
                            Try Again
                        </Button>
                        <Button onClick={onBack} variant="ghost" className="w-full">
                            Back to Dashboard
                        </Button>
                    </div>
                </Card>
            )}
        </div>
    );
};