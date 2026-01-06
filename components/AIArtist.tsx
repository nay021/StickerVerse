
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types.ts';
import { createArtistAssistant } from '../services/geminiService.ts';

interface AIArtistProps {
  onUsePrompt: (prompt: string) => void;
}

export const AIArtist: React.FC<AIArtistProps> = ({ onUsePrompt }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Olá! Eu sou a Aura. Precisa de inspiração para seus adesivos? Me conte no que você está pensando!" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);
  const assistantRef = useRef<any>(null);

  useEffect(() => {
    if (!assistantRef.current) {
      assistantRef.current = createArtistAssistant();
    }
  }, []);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    try {
      const response = await assistantRef.current.sendMessage({ message: userMsg });
      setMessages(prev => [...prev, { role: 'model', text: response.text }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'model', text: "Ops, perdi meu pincel por um segundo. Pode tentar de novo?" }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-full glass rounded-3xl overflow-hidden border-indigo-500/20">
      <div className="p-4 border-b border-white/5 bg-white/5 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-500 to-indigo-500 flex items-center justify-center animate-pulse">
          <i className="fa-solid fa-sparkles text-white text-xs"></i>
        </div>
        <div>
          <h3 className="font-bold text-sm">Assistente Aura</h3>
          <p className="text-[10px] text-indigo-400 uppercase tracking-tighter">Artista IA</p>
        </div>
      </div>
      
      <div ref={chatRef} className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
              m.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-tr-none' 
                : 'bg-white/10 text-gray-200 rounded-tl-none'
            }`}>
              {m.text}
              {m.role === 'model' && m.text.includes('"') && (
                <button 
                  onClick={() => {
                    const match = m.text.match(/"([^"]+)"/);
                    if (match) onUsePrompt(match[1]);
                  }}
                  className="block mt-2 text-[10px] bg-indigo-500/30 hover:bg-indigo-500/50 p-1 px-2 rounded-lg transition-colors border border-indigo-500/20"
                >
                  <i className="fa-solid fa-copy mr-1"></i> Usar Ideia
                </button>
              )}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white/10 p-3 rounded-2xl rounded-tl-none flex gap-1">
              <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 p-t-0">
        <div className="relative">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
            placeholder="Peça ideias para a Aura..."
            className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-3 pr-10 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
          <button 
            onClick={handleSend}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-indigo-400 hover:text-indigo-300"
          >
            <i className="fa-solid fa-paper-plane text-xs"></i>
          </button>
        </div>
      </div>
    </div>
  );
};
