import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Sparkles, Loader2, Bot, Mic, MicOff, AudioWaveform, RefreshCw } from 'lucide-react';
import { streamMessageToGemini } from '../services/geminiService';
import { useLive } from '../hooks/useLive';

interface Message {
  role: 'user' | 'model';
  text: string;
}

const SUGGESTIONS = [
  "What are Nikhil's main skills?",
  "Tell me about his CognifyAI project",
  "How can I contact him?",
  "Does he have experience with Tableau?"
];

const GeminiChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Hello! My name is Nikhil. Welcome to my profile. Let's connect!" }
  ]);
  const [isSuggestionsExiting, setIsSuggestionsExiting] = useState(false);
  const [selectedSuggestion, setSelectedSuggestion] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  
  // Voice Hook
  const { connect, disconnect, isConnected, isSpeaking, isUserSpeaking, volume, error: voiceError } = useLive();
  const [isVoiceMode, setIsVoiceMode] = useState(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen, isVoiceMode, isSuggestionsExiting]);

  // Handle switching modes
  const toggleVoiceMode = async () => {
    if (isVoiceMode) {
      disconnect();
      setIsVoiceMode(false);
    } else {
      setIsVoiceMode(true);
      await connect();
    }
  };

  // Close voice connection if chat closes
  useEffect(() => {
    if (!isOpen && isConnected) {
      disconnect();
      setIsVoiceMode(false);
    }
  }, [isOpen, isConnected, disconnect]);

  const handleSend = async (textOverride?: string) => {
    const textToSend = textOverride || input;
    if (!textToSend.trim() || isLoading) return;

    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: textToSend }]);
    setIsLoading(true);

    try {
      // Prepare history
      const historyForApi = messages.map(m => ({
        role: m.role === 'model' ? 'model' : 'user',
        parts: [{ text: m.text }]
      }));

      // Add a placeholder message for the model response
      setMessages(prev => [...prev, { role: 'model', text: '' }]);

      const stream = streamMessageToGemini(textToSend, historyForApi);
      
      let hasContent = false;
      for await (const chunk of stream) {
        hasContent = true;
        setMessages(prev => {
          const newArr = [...prev];
          const lastIndex = newArr.length - 1;
          // Ensure we are updating the last model message
          if (newArr[lastIndex].role === 'model') {
             newArr[lastIndex] = {
               ...newArr[lastIndex],
               text: newArr[lastIndex].text + chunk
             };
          }
          return newArr;
        });
      }
      
      if (!hasContent) {
        throw new Error("No response received");
      }
      
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => {
          const newArr = [...prev];
          const lastIndex = newArr.length - 1;
          const errorMessage = "I apologize, but I'm encountering a temporary connection issue. Please check your internet connection or try asking again in a moment.";
          
          if (newArr[lastIndex].role === 'model' && newArr[lastIndex].text === '') {
              newArr[lastIndex].text = errorMessage;
          } else {
              newArr.push({ role: 'model', text: errorMessage });
          }
          return newArr;
      });
    } finally {
      setIsLoading(false);
      // Focus input after interaction
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setSelectedSuggestion(suggestion);
    setInput(suggestion); // Visual feedback: put text in input
    setIsSuggestionsExiting(true);
    inputRef.current?.focus(); // Activate input field
    
    // Animate out before sending
    setTimeout(() => {
      handleSend(suggestion);
      setIsSuggestionsExiting(false);
      setSelectedSuggestion(null);
    }, 600);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Helper to determine status text
  const getStatusText = () => {
    if (voiceError) return "Connection Interrupted";
    if (isSpeaking) return "Nikhil is speaking...";
    if (isUserSpeaking) return "Listening...";
    return "Processing...";
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Animation Styles */}
      <style>{`
        @keyframes messageFadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-message-fade-in {
          animation: messageFadeIn 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }
      `}</style>

      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 w-[90vw] md:w-96 h-[500px] border border-white/10 rounded-2xl shadow-2xl shadow-black/50 flex flex-col overflow-hidden animate-[fade-in-up_0.3s_ease-out] relative bg-zinc-950">
          
          {/* Tech Background Layers */}
          <div className="absolute inset-0 pointer-events-none z-0">
             {/* Subtle Grid Pattern */}
             <div className="absolute inset-0 bg-[linear-gradient(to_right,#3f3f46_1px,transparent_1px),linear-gradient(to_bottom,#3f3f46_1px,transparent_1px)] bg-[size:20px_20px] opacity-[0.08]"></div>
             
             {/* Tech Circuit Pattern Overlay - very subtle */}
             <div className="absolute inset-0 opacity-[0.03]"
                 style={{
                   backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 20h20v20H20zM0 0h20v20H0z' fill='%2306b6d4' fill-rule='evenodd'/%3E%3C/svg%3E")`,
                 }}
             ></div>

             {/* Ambient Gradient Glows */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-900/10 rounded-full blur-3xl"></div>
             <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-900/10 rounded-full blur-3xl"></div>
          </div>

          {/* Header */}
          <div className="relative z-10 p-4 bg-gradient-to-r from-cyan-600/90 to-blue-600/90 backdrop-blur-md flex justify-between items-center shadow-lg shrink-0 border-b border-white/10">
            <div className="flex items-center text-white">
              <Bot className="w-5 h-5 mr-2" />
              <span className="font-bold tracking-wide text-lg">AI Assistant</span>
            </div>
            <div className="flex items-center space-x-2">
              <button 
                onClick={toggleVoiceMode}
                className={`p-1.5 rounded-full transition-colors ${isVoiceMode ? 'bg-white text-cyan-600' : 'text-white/80 hover:text-white hover:bg-white/10'}`}
                title={isVoiceMode ? "Switch to Text" : "Switch to Voice"}
              >
                {isVoiceMode ? <Mic size={20} fill="currentColor" /> : <MicOff size={20} />}
              </button>
              <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white transition-colors">
                <X size={22} />
              </button>
            </div>
          </div>

          {/* Body */}
          {isVoiceMode ? (
            // VOICE MODE UI
            <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-6 text-center overflow-hidden">
               {/* Background Glow for Voice */}
               <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full blur-3xl transition-opacity duration-500 ${voiceError ? 'bg-red-500/10 opacity-100' : isSpeaking ? 'bg-cyan-500/10 opacity-100' : 'opacity-30'}`} />
               
               {/* Visualizer Circle */}
               <div className="relative z-10 mb-8">
                 <div 
                   className={`w-24 h-24 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 border border-white/20 
                     ${voiceError 
                       ? 'bg-red-500/10 border-red-500/50 shadow-red-500/20' 
                       : 'bg-gradient-to-br from-cyan-500 to-blue-600 shadow-cyan-500/30'}`}
                   style={{ transform: `scale(${voiceError ? 1 : 1 + Math.min(volume * 2, 0.5)})` }}
                 >
                   {voiceError ? <MicOff className="w-10 h-10 text-red-400" /> : <Mic className="w-10 h-10 text-white" />}
                 </div>
                 
                 {/* Ripple effects - only if no error */}
                 {!voiceError && (
                   <>
                     <div className={`absolute top-0 left-0 w-full h-full rounded-full border-2 border-cyan-500/50 ${isSpeaking || isUserSpeaking ? 'animate-ping' : ''}`} />
                     <div className={`absolute -top-2 -left-2 w-[115%] h-[115%] rounded-full border border-cyan-500/30 ${isSpeaking || isUserSpeaking ? 'animate-pulse delay-75' : ''}`} />
                   </>
                 )}
               </div>

               <h3 className={`text-xl font-bold mb-2 tracking-wide transition-colors duration-300 ${voiceError ? 'text-red-400' : isSpeaking ? 'text-cyan-400' : 'text-white'}`}>
                 {getStatusText()}
               </h3>
               
               <p className="text-gray-400 text-base font-medium max-w-[85%]">
                 {voiceError 
                   ? "We couldn't establish a voice connection. This might be due to network issues or browser permissions." 
                   : "Ask me anything about my projects, skills, or experience."}
               </p>

               {voiceError && (
                 <button 
                   onClick={() => connect()}
                   className="mt-8 flex items-center px-6 py-3 bg-red-500/10 text-red-400 border border-red-500/30 rounded-full text-base font-semibold hover:bg-red-500/20 hover:scale-105 transition-all cursor-pointer group"
                 >
                   <RefreshCw className="w-5 h-5 mr-2 group-hover:rotate-180 transition-transform duration-500" />
                   Retry Connection
                 </button>
               )}
               
               {!voiceError && (
                 <div className="absolute bottom-6 flex space-x-2">
                    <div className={`w-1 h-3 bg-cyan-500 rounded-full ${isSpeaking ? 'animate-[bounce_1s_infinite]' : 'opacity-30'}`}></div>
                    <div className={`w-1 h-5 bg-cyan-500 rounded-full ${isSpeaking ? 'animate-[bounce_1s_infinite_0.1s]' : 'opacity-30'}`}></div>
                    <div className={`w-1 h-3 bg-cyan-500 rounded-full ${isSpeaking ? 'animate-[bounce_1s_infinite_0.2s]' : 'opacity-30'}`}></div>
                 </div>
               )}
            </div>
          ) : (
            // TEXT MODE UI
            <>
              <div className="relative z-10 flex-1 overflow-y-auto p-4 space-y-5">
                {messages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-message-fade-in`}>
                    <div className={`max-w-[85%] p-3.5 rounded-2xl text-base font-medium leading-relaxed shadow-sm backdrop-blur-sm ${
                      msg.role === 'user' 
                        ? 'bg-blue-600/90 text-white rounded-br-none shadow-blue-500/10' 
                        : 'bg-surface/80 border border-white/10 text-gray-200 rounded-bl-none shadow-black/20'
                    }`}>
                      {msg.text.replace(/\*/g, '')}
                    </div>
                  </div>
                ))}
                
                {isLoading && messages[messages.length - 1].role === 'user' && (
                  <div className="flex justify-start animate-message-fade-in">
                    <div className="bg-surface/80 backdrop-blur-sm border border-white/10 p-3 rounded-2xl rounded-bl-none flex items-center space-x-2">
                      <Loader2 className="w-5 h-5 animate-spin text-cyan-500" />
                      <span className="text-sm font-medium text-gray-400">Thinking...</span>
                    </div>
                  </div>
                )}
                
                {/* Suggested Questions */}
                {(messages.length === 1 || isSuggestionsExiting) && !isLoading && (
                  <div className={`mt-4 transition-all duration-500 ease-in-out transform origin-top ${isSuggestionsExiting ? 'opacity-0 translate-y-8 scale-95 blur-sm pointer-events-none' : 'opacity-100 translate-y-0 scale-100'}`}>
                    <p className="text-xs text-gray-500 mb-3 font-semibold uppercase tracking-wider">Suggested Questions</p>
                    <div className="flex flex-wrap gap-2.5">
                      {SUGGESTIONS.map((suggestion, idx) => {
                        const isSelected = selectedSuggestion === suggestion;
                        return (
                          <button
                            key={idx}
                            onClick={() => handleSuggestionClick(suggestion)}
                            disabled={isSuggestionsExiting}
                            className={`text-sm font-semibold border px-3.5 py-2 rounded-full transition-all duration-300 text-left backdrop-blur-sm
                              ${isSelected 
                                ? 'bg-cyan-500 border-cyan-500 text-white shadow-[0_0_15px_rgba(6,182,212,0.5)] scale-105 z-10' 
                                : 'bg-surface/60 border-cyan-500/20 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-500/50 hover:shadow-cyan-500/10'}
                              ${isSuggestionsExiting && !isSelected ? 'opacity-50 blur-[1px]' : ''}
                            `}
                          >
                            {suggestion}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="relative z-10 p-4 bg-surface/80 backdrop-blur-md border-t border-white/10">
                <div className={`flex items-center bg-black/40 rounded-full border px-4 py-2.5 transition-all duration-300 ${isSuggestionsExiting ? 'border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.3)] bg-cyan-950/30' : 'border-white/10 focus-within:border-cyan-500/50'}`}>
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask about Nikhil..."
                    className="flex-1 bg-transparent outline-none text-base font-medium text-white placeholder-gray-500"
                    disabled={isLoading}
                  />
                  <button 
                    onClick={() => handleSend()} 
                    disabled={isLoading || !input.trim()}
                    className={`ml-2 p-2 rounded-full ${input.trim() ? 'text-cyan-400 hover:bg-cyan-400/10' : 'text-gray-600'} transition-colors`}
                  >
                    <Send size={20} />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all duration-300 hover:scale-110 z-50"
      >
        {isOpen ? <X className="text-white" size={24} /> : <Sparkles className="text-white" size={24} />}
        {!isOpen && (
           <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse border-2 border-zinc-950"></span>
        )}
      </button>
    </div>
  );
};

export default GeminiChat;