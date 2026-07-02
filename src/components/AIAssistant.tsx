/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, BookOpen, ArrowUpRight, Copy, Check, Info } from 'lucide-react';
import { AI_TOOLS_DATA } from '../data/tools';
import { AITool } from '../types';

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: Date;
  tools?: AITool[];
  suggestedPrompt?: string;
}

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: 'Namaste! I am your SAFAL AI Assistant. Ask me how to achieve any educational task or design goal, and I will recommend the absolute best tools and perfect prompt templates for you!',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Math.random().toString(),
      sender: 'user',
      text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Simulated Intelligence / Context Matching
    setTimeout(() => {
      const lowerText = text.toLowerCase();
      let replyText = "";
      let matchedTools: AITool[] = [];
      let customPrompt = "";

      if (lowerText.includes('science') || lowerText.includes('lesson plan') || lowerText.includes('curriculum')) {
        replyText = "To design a comprehensive Grade 9 Science lesson plan aligned with Nepal's National Curriculum, I recommend combining the intelligence of Gemini for drafting content, with Gamma for instant slide layouts, and NotebookLM for source-grounded materials.";
        matchedTools = AI_TOOLS_DATA.filter(t => ['gemini', 'notebooklm', 'gamma'].includes(t.id));
        customPrompt = 'Act as an expert Science teacher in Nepal. Create a 45-minute lesson plan for Class 9 on "Force and Motion" following the CDC curriculum guidelines. Include 3 hands-on classroom activities requiring zero cost materials, and 5 conceptual check questions.';
      } else if (lowerText.includes('quiz') || lowerText.includes('mcq') || lowerText.includes('assessment') || lowerText.includes('test')) {
        replyText = "For drafting and playing high-quality classroom quizzes or term assessments, Quizizz AI is unmatched for gamified, device-friendly tests, while Kahoot! AI works incredibly well for interactive group reviews. You can also generate questions with ChatGPT.";
        matchedTools = AI_TOOLS_DATA.filter(t => ['quizizz', 'kahoot', 'chatgpt'].includes(t.id));
        customPrompt = 'Create a comprehensive 50-mark terminal exam paper for Class 9 Mathematics on the chapter "Sets" following the CDC guidelines. Divide the assessment into Remember, Apply, and Evaluate cognitive levels. Include a detailed marking scheme.';
      } else if (lowerText.includes('slide') || lowerText.includes('ppt') || lowerText.includes('presentation')) {
        replyText = "Creating modern slide decks is incredibly simple with Gamma (which builds slides from plain text templates) and Beautiful.ai (which automatically handles professional layout constraints).";
        matchedTools = AI_TOOLS_DATA.filter(t => ['gamma', 'beautiful-ai'].includes(t.id));
        customPrompt = 'Act as a professional educational slide designer. I need to create a 7-slide presentation to introduce Class 10 to the topic of Mendel’s Laws of Inheritance. Provide slide titles, visual recommendations, and clear bullets.';
      } else if (lowerText.includes('image') || lowerText.includes('poster') || lowerText.includes('design') || lowerText.includes('flyer')) {
        replyText = "For generating textbook drawings and visual diagrams, Ideogram AI is the best at rendering printed, readable words. For custom notices, student certificates, or parent flyers, Canva is the ultimate tool.";
        matchedTools = AI_TOOLS_DATA.filter(t => ['ideogram', 'canva', 'adobe-express'].includes(t.id));
        customPrompt = 'A child-friendly educational poster that says "WATER IS LIFE" in big, playful, friendly blue letters. Show water drops hugging plants, a smiling sun, and clean rivers. 3D claymation style.';
      } else if (lowerText.includes('audio') || lowerText.includes('podcast') || lowerText.includes('voice')) {
        replyText = "To convert text into beautiful speech for language listening tests or stories, ElevenLabs delivers absolute lifelike quality, whereas Speechify helps students with reading challenges by reading PDFs aloud.";
        matchedTools = AI_TOOLS_DATA.filter(t => ['elevenlabs', 'speechify'].includes(t.id));
        customPrompt = 'Read this story in a warm, comforting grandfatherly tone with emotional pauses: "Many years ago, high in the Himalayas, there lived a shepherd who knew the secret language of the wind..."';
      } else {
        replyText = "I suggest using Google Gemini as your main conversational planning assistant, Perplexity AI for live academic research, and Canva for designing your classroom learning resources. Let me know if you'd like a specific prompt for any other topic!";
        matchedTools = AI_TOOLS_DATA.filter(t => ['gemini', 'perplexity', 'canva'].includes(t.id));
        customPrompt = 'Create 5 distinct growth-oriented report card comments for my students following a Strength-Opportunity-Encouragement structure.';
      }

      const assistantMsg: Message = {
        id: Math.random().toString(),
        sender: 'assistant',
        text: replyText,
        timestamp: new Date(),
        tools: matchedTools,
        suggestedPrompt: customPrompt
      };

      setMessages(prev => [...prev, assistantMsg]);
    }, 1200);
  };

  const suggestionChips = [
    "Grade 9 Science Lesson Plan",
    "How to create an MCQ Quiz?",
    "Slides for Heredity Chapter",
    "Image prompt for water cycle"
  ];

  return (
    <div id="ai-assistant-container" className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {/* Expanded Chat Box */}
      {isOpen ? (
        <div id="assistant-panel" className="mb-4 flex h-[500px] w-[360px] flex-col rounded-2xl border border-slate-100 bg-white shadow-2xl ring-1 ring-black/5 animate-in slide-in-from-bottom duration-300 md:w-[400px]">
          {/* Header */}
          <div className="flex items-center justify-between rounded-t-2xl bg-blue-600 p-4 text-white">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
                <Sparkles className="h-4.5 w-4.5" />
              </div>
              <div>
                <p className="font-sans text-xs font-bold leading-none">SAFAL AI Assistant</p>
                <span className="text-[9px] font-medium text-blue-100 uppercase tracking-wider">Teacher Guidance Copilot</span>
              </div>
            </div>
            <button 
              id="btn-close-assistant"
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1 text-white/80 hover:bg-white/10 transition cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages body */}
          <div className="flex-1 overflow-y-auto bg-slate-50 p-4 space-y-4">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                {/* Text bubble */}
                <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs font-medium leading-relaxed shadow-sm
                  ${msg.sender === 'user' 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-white text-slate-800 rounded-tl-none'}`}>
                  {msg.text}
                </div>

                {/* Suggested tools card (attached to message) */}
                {msg.tools && msg.tools.length > 0 && (
                  <div className="mt-2 w-full max-w-[85%] space-y-2">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide px-1">Recommended AI tools:</p>
                    {msg.tools.map(tool => (
                      <div key={tool.id} className="flex flex-col gap-2 rounded-xl border border-slate-100 bg-white p-3 shadow-sm">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-blue-50 text-[10px] font-extrabold text-blue-600">
                              {tool.name[0]}
                            </div>
                            <span className="text-xs font-bold text-slate-800">{tool.name}</span>
                          </div>
                          <span className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[8px] font-semibold text-slate-500">
                            {tool.pricing}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-500 leading-normal">{tool.bestFor}</p>
                        <a
                          href={tool.launchUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-1 rounded-lg bg-blue-50 py-1.5 text-[10px] font-bold text-blue-600 transition hover:bg-blue-100"
                        >
                          <span>Launch {tool.name}</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      </div>
                    ))}
                  </div>
                )}

                {/* Suggested Prompt card (attached to message) */}
                {msg.suggestedPrompt && (
                  <div className="mt-2 w-full max-w-[85%] rounded-xl border border-amber-100 bg-amber-50/40 p-3 shadow-inner">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-bold text-amber-800 flex items-center gap-1">
                        <BookOpen className="h-3 w-3" />
                        Recommended Copyable Prompt:
                      </span>
                      <button
                        onClick={() => copyToClipboard(msg.suggestedPrompt || '', msg.id)}
                        className="rounded-md p-1 text-amber-800 hover:bg-amber-100 transition cursor-pointer"
                        title="Copy Prompt"
                      >
                        {copiedId === msg.id ? (
                          <Check className="h-3 w-3 text-emerald-600" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </button>
                    </div>
                    <p className="text-[10px] font-medium text-amber-900 leading-relaxed italic">
                      "{msg.suggestedPrompt}"
                    </p>
                  </div>
                )}

                <span className="mt-1 text-[8px] text-slate-400 px-1">
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick chips container */}
          <div className="border-t border-slate-100 bg-white p-2">
            <div className="flex flex-wrap gap-1.5">
              {suggestionChips.map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(chip)}
                  className="rounded-full border border-slate-200 px-2.5 py-1 text-[10px] font-semibold text-slate-600 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-600 transition cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Footer Input */}
          <div className="flex items-center gap-2 border-t border-slate-100 bg-white p-3">
            <input
              id="assistant-input-box"
              type="text"
              placeholder="Ask for lesson plans, quizzes..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
              className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-800 outline-none focus:border-blue-500"
            />
            <button
              id="btn-send-message"
              onClick={() => handleSend(input)}
              className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 transition cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      ) : null}

      {/* Floating Button Toggle */}
      <button
        id="btn-assistant-toggle"
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-12 items-center gap-2 rounded-full bg-[#2563EB] px-4 text-white shadow-[0_10px_25px_rgba(37,99,235,0.3)] transition-all hover:bg-blue-700 hover:scale-105 active:scale-95 cursor-pointer"
        aria-label="Toggle Assistant"
      >
        <MessageSquare className="h-5 w-5" />
        <span className="text-xs font-bold tracking-wider uppercase sm:block">Ask Assistant</span>
        <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
      </button>
    </div>
  );
}
