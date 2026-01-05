
import React, { useState, useRef, useEffect } from 'react';
import { Product, Sale } from '../types';
import { getInventoryInsights } from '../services/geminiService';

interface AIAssistantProps {
  products: Product[];
  sales: Sale[];
}

const AIAssistant: React.FC<AIAssistantProps> = ({ products, sales }) => {
  const [messages, setMessages] = useState<{role: 'user' | 'assistant', text: string}[]>([
    { role: 'assistant', text: "Hello! I'm your OmniPOS AI Assistant. Ask me anything about your inventory, sales trends, or for suggestions on promotions!" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const response = await getInventoryInsights(products, sales, userMsg);
      setMessages(prev => [...prev, { role: 'assistant', text: response }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', text: "Sorry, I had trouble reaching the brain center. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const suggestions = [
    "What are my low stock items?",
    "Show me a summary of today's sales.",
    "Which item is my best seller?",
    "Suggest a strategy to clear old stock."
  ];

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
      <div className="p-6 border-b border-gray-100 flex items-center space-x-4 bg-indigo-600 text-white">
        <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-2xl">✨</div>
        <div>
          <h3 className="text-xl font-bold">Smart Inventory Assistant</h3>
          <p className="text-xs text-indigo-100 font-medium">Powered by Gemini AI</p>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-6">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-4 rounded-2xl ${
              msg.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-tr-none shadow-md shadow-indigo-100' 
                : 'bg-gray-100 text-gray-800 rounded-tl-none'
            }`}>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 p-4 rounded-2xl rounded-tl-none flex space-x-1">
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 bg-gray-50 border-t border-gray-100 space-y-4">
        <div className="flex flex-wrap gap-2">
          {suggestions.map((s, i) => (
            <button 
              key={i} 
              onClick={() => { setInput(s); }}
              className="text-xs px-4 py-2 bg-white border border-gray-200 rounded-full hover:border-indigo-500 hover:text-indigo-600 transition-all font-medium text-gray-500"
            >
              {s}
            </button>
          ))}
        </div>
        <div className="relative">
          <input
            type="text"
            className="w-full pl-6 pr-16 py-4 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            placeholder="Type your question about your business..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <button 
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center hover:bg-indigo-700 disabled:opacity-50 transition-all"
          >
            🚀
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
