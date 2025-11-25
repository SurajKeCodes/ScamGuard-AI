import React, { useState, useRef, useEffect } from 'react';
import { Card, Button, Input } from '../components/UIComponents';
import { MessageSquare, ArrowLeft, Send, User, Bot } from 'lucide-react';
import { initInterviewChat, sendChatMessage } from '../services/geminiService';
import { ChatMessage } from '../types';

export const InterviewCoach = ({ onBack }: { onBack: () => void }) => {
  const [role, setRole] = useState('');
  const [started, setStarted] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleStart = async () => {
      if (!role.trim()) return;
      setLoading(true);
      try {
          const intro = await initInterviewChat(role);
          setMessages([{ id: '1', role: 'model', text: intro, timestamp: new Date() }]);
          setStarted(true);
      } catch (e) {
          console.error(e);
      } finally {
          setLoading(false);
      }
  };

  const handleSend = async () => {
      if (!input.trim()) return;
      const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', text: input, timestamp: new Date() };
      setMessages(prev => [...prev, userMsg]);
      setInput('');
      setLoading(true);

      try {
          const response = await sendChatMessage(userMsg.text);
          const aiMsg: ChatMessage = { id: (Date.now() + 1).toString(), role: 'model', text: response, timestamp: new Date() };
          setMessages(prev => [...prev, aiMsg]);
      } catch (e) {
          console.error(e);
      } finally {
          setLoading(false);
      }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20 h-[85vh] flex flex-col">
      <div className="flex items-center gap-4 mb-2 flex-shrink-0">
        <button onClick={onBack} className="p-2 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors">
            <ArrowLeft size={24} />
        </button>
        <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <MessageSquare className="text-cyan-500" /> AI Mock Interviewer
            </h2>
            <p className="text-slate-400 text-sm">Practice with a ruthless AI recruiter.</p>
        </div>
      </div>

      {!started ? (
          <Card className="flex flex-col items-center justify-center h-full p-12 text-center space-y-6">
              <div className="p-4 bg-cyan-500/10 rounded-full">
                  <Bot size={48} className="text-cyan-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">Choose Your Challenge</h3>
              <p className="text-slate-400 max-w-md">
                  I will act as a hiring manager. Tell me the job role you are applying for, and I will begin the interview.
              </p>
              <div className="w-full max-w-md space-y-4">
                  <Input 
                    placeholder="e.g. Senior React Developer, Marketing Manager, Data Analyst..." 
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="text-center"
                  />
                  <Button onClick={handleStart} isLoading={loading} disabled={!role.trim()} className="w-full bg-cyan-600 hover:bg-cyan-500 text-white">
                      Start Interview
                  </Button>
              </div>
          </Card>
      ) : (
          <Card className="flex-1 flex flex-col overflow-hidden bg-slate-900 border-slate-700">
              {/* Chat Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-slate-700">
                  {messages.map((msg) => (
                      <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                          <div className={`flex gap-3 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-blue-600' : 'bg-cyan-600'}`}>
                                  {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                              </div>
                              <div className={`p-3 rounded-2xl text-sm leading-relaxed ${
                                  msg.role === 'user' 
                                    ? 'bg-blue-600/20 text-blue-100 rounded-tr-none border border-blue-500/30' 
                                    : 'bg-slate-800 text-slate-200 rounded-tl-none border border-slate-700'
                                }`}>
                                  {msg.text}
                              </div>
                          </div>
                      </div>
                  ))}
                  {loading && (
                      <div className="flex justify-start">
                          <div className="flex gap-3">
                              <div className="w-8 h-8 rounded-full bg-cyan-600 flex items-center justify-center">
                                  <Bot size={16} />
                              </div>
                              <div className="bg-slate-800 p-3 rounded-2xl rounded-tl-none border border-slate-700 flex items-center gap-1">
                                  <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce"></div>
                                  <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-100"></div>
                                  <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-200"></div>
                              </div>
                          </div>
                      </div>
                  )}
                  <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="p-4 bg-slate-950 border-t border-slate-800 flex gap-2">
                  <Input 
                    placeholder="Type your answer..." 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    autoFocus
                  />
                  <Button onClick={handleSend} disabled={!input.trim() || loading} variant="primary">
                      <Send size={18} />
                  </Button>
              </div>
          </Card>
      )}
    </div>
  );
};