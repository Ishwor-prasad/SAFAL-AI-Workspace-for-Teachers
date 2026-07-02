/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  BookOpen, 
  ArrowUpRight, 
  Copy, 
  Check, 
  Heart, 
  Info, 
  Search, 
  Bell, 
  ChevronDown, 
  Menu, 
  X, 
  LayoutDashboard, 
  BookOpenCheck, 
  ClipboardCheck, 
  Presentation, 
  Palette, 
  Camera, 
  Video, 
  Mic, 
  SearchCode, 
  FileText, 
  Map, 
  GraduationCap, 
  Rss, 
  Settings,
  ChevronLeft,
  ChevronRight,
  Play, 
  ArrowRight, 
  ExternalLink, 
  Award, 
  CheckCircle, 
  Bookmark, 
  Share2, 
  Sliders, 
  BookOpenText, 
  AlertCircle, 
  HelpCircle,
  Clock,
  User,
  HeartCrack,
  FileDown
} from 'lucide-react';

// Data Imports
import { AI_TOOLS_DATA, WORKFLOWS_DATA } from './data/tools';
import { PROMPTS_DATA } from './data/prompts';
import { NEPAL_CURRICULUM_DATA } from './data/curriculum';
import { COURSES_DATA } from './data/courses';
import { AI_UPDATES_DATA } from './data/updates';
import { AITool, Prompt, Course, AIUpdate } from './types';

// Components
import TopNav from './components/TopNav';
import Sidebar from './components/Sidebar';
import AIAssistant from './components/AIAssistant';
import Footer from './components/Footer';

export default function App() {
  // Routing & Page Navigation
  const [currentRoute, setCurrentRoute] = useState<string>(() => {
    // Read route from location hash on load (e.g., #/teaching)
    const hash = window.location.hash.replace('#', '');
    return hash.startsWith('/tool/') ? '/tool' : (hash || '/');
  });
  
  const [selectedToolId, setSelectedToolId] = useState<string | null>(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash.startsWith('/tool/')) {
      return hash.replace('/tool/', '');
    }
    return null;
  });

  // Sidebar controls
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Bookmarking & Progress States (Persisted in localStorage)
  const [bookmarkedTools, setBookmarkedTools] = useState<string[]>(() => {
    const saved = localStorage.getItem('safal_bookmarked_tools');
    return saved ? JSON.parse(saved) : ['gemini', 'canva', 'quizizz'];
  });

  const [bookmarkedPrompts, setBookmarkedPrompts] = useState<string[]>(() => {
    const saved = localStorage.getItem('safal_bookmarked_prompts');
    return saved ? JSON.parse(saved) : ['pr-lp-1', 'pr-qp-1'];
  });

  const [completedLessons, setCompletedLessons] = useState<string[]>(() => {
    const saved = localStorage.getItem('safal_completed_lessons');
    return saved ? JSON.parse(saved) : [];
  });

  // Selected curriculum parameters
  const [selectedClassId, setSelectedClassId] = useState('class-9');
  const [selectedSubjectId, setSelectedSubjectId] = useState('science-9');
  const [selectedChapterId, setSelectedChapterId] = useState('c9-sci-1');

  // Selected Academy course state
  const [activeCourseId, setActiveCourseId] = useState<string | null>(null);
  const [activeLessonIndex, setActiveLessonIndex] = useState<number>(0);

  // Notification / Alert states
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Settings customizable fields
  const [teacherProfile, setTeacherProfile] = useState(() => {
    const saved = localStorage.getItem('safal_teacher_profile');
    return saved ? JSON.parse(saved) : {
      name: 'Ishwor Dhungana',
      school: 'SAFAL Secondary Model School',
      district: 'Kathmandu',
      subject: 'Science & Technology',
      email: 'aisafal666@gmail.com'
    };
  });

  // Prompt Filter Category
  const [activePromptCategory, setActivePromptCategory] = useState<string>('All');

  // Sync state changes with LocalStorage
  useEffect(() => {
    localStorage.setItem('safal_bookmarked_tools', JSON.stringify(bookmarkedTools));
  }, [bookmarkedTools]);

  useEffect(() => {
    localStorage.setItem('safal_bookmarked_prompts', JSON.stringify(bookmarkedPrompts));
  }, [bookmarkedPrompts]);

  useEffect(() => {
    localStorage.setItem('safal_completed_lessons', JSON.stringify(completedLessons));
  }, [completedLessons]);

  useEffect(() => {
    localStorage.setItem('safal_teacher_profile', JSON.stringify(teacherProfile));
  }, [teacherProfile]);

  // Sync hash with state router
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash.startsWith('/tool/')) {
        setSelectedToolId(hash.replace('/tool/', ''));
        setCurrentRoute('/tool');
      } else {
        setSelectedToolId(null);
        setCurrentRoute(hash || '/');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Custom Navigation function
  const navigateTo = (route: string, params?: any) => {
    if (route.startsWith('/tool/')) {
      const toolId = route.replace('/tool/', '');
      setSelectedToolId(toolId);
      setCurrentRoute('/tool');
      window.location.hash = `/tool/${toolId}`;
    } else {
      setSelectedToolId(null);
      setCurrentRoute(route);
      window.location.hash = route;
    }
  };

  // Toast notifier helper
  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Clipboard Copier helper
  const copyText = (text: string, id: string, label = 'Copied to clipboard!') => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    showToast(label);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Favorites logic togglers
  const toggleToolBookmark = (id: string) => {
    if (bookmarkedTools.includes(id)) {
      setBookmarkedTools(prev => prev.filter(item => item !== id));
      showToast('Removed tool from Favorites');
    } else {
      setBookmarkedTools(prev => [...prev, id]);
      showToast('Added tool to Favorites');
    }
  };

  const togglePromptBookmark = (id: string) => {
    if (bookmarkedPrompts.includes(id)) {
      setBookmarkedPrompts(prev => prev.filter(item => item !== id));
      showToast('Removed prompt from Favorites');
    } else {
      setBookmarkedPrompts(prev => [...prev, id]);
      showToast('Added prompt to Favorites');
    }
  };

  // Academy Lesson Progress
  const toggleLessonComplete = (lessonId: string) => {
    if (completedLessons.includes(lessonId)) {
      setCompletedLessons(prev => prev.filter(item => item !== lessonId));
    } else {
      setCompletedLessons(prev => [...prev, lessonId]);
      showToast('Lesson marked as completed! Keep up the good work.');
    }
  };

  // Find tool detail data
  const activeTool = selectedToolId ? AI_TOOLS_DATA.find(t => t.id === selectedToolId) : null;

  // Render Tool Card helper
  const renderToolCard = (tool: AITool) => {
    const isBookmarked = bookmarkedTools.includes(tool.id);
    return (
      <div 
        key={tool.id} 
        id={`tool-card-${tool.id}`}
        className="group relative flex flex-col justify-between rounded-[18px] border border-[#F1F5F9] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-100 hover:shadow-md hover:shadow-blue-500/5"
      >
        <div>
          {/* Header row */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 font-sans text-lg font-black text-blue-600 shadow-inner group-hover:scale-105 transition duration-200">
                {tool.name[0]}
              </div>
              <div>
                <h4 className="font-sans text-sm font-bold text-slate-800 tracking-tight group-hover:text-blue-600 transition">
                  {tool.name}
                </h4>
                <span className="text-[10px] font-bold tracking-wider uppercase text-slate-400">
                  {tool.category.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Bookmark button */}
            <button
              onClick={() => toggleToolBookmark(tool.id)}
              className={`rounded-lg p-1.5 transition active:scale-90 cursor-pointer
                ${isBookmarked ? 'text-rose-500 bg-rose-50' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'}`}
              title={isBookmarked ? 'Remove Bookmark' : 'Bookmark Tool'}
            >
              <Heart className="h-4 w-4 fill-current" />
            </button>
          </div>

          {/* Description */}
          <p className="mt-4 text-xs font-medium text-slate-500 leading-relaxed line-clamp-3">
            {tool.description}
          </p>

          {/* Best For block */}
          <div className="mt-4 rounded-xl bg-slate-50/50 p-3 border border-slate-100">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Best For:</p>
            <p className="mt-0.5 text-xs font-semibold text-slate-700 leading-snug">
              {tool.bestFor}
            </p>
          </div>
        </div>

        {/* Footer info & Buttons */}
        <div className="mt-5">
          <div className="flex items-center justify-between border-t border-slate-50 pt-3 text-[10px] font-bold">
            <span className={`rounded-full px-2 py-0.5 uppercase tracking-wider
              ${tool.pricing === 'Free' ? 'bg-emerald-50 text-emerald-700' : 
                tool.pricing === 'Freemium' ? 'bg-blue-50 text-blue-700' : 'bg-purple-50 text-purple-700'}`}>
              {tool.pricing}
            </span>
            <span className="text-slate-400 uppercase">
              {tool.difficulty} Level
            </span>
          </div>

          {/* Action Row */}
          <div className="mt-4 flex gap-2">
            <a
              href={tool.launchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-blue-600 py-2.5 text-xs font-bold text-white shadow-md shadow-blue-500/10 transition hover:bg-blue-700 active:scale-95"
            >
              <span>Launch</span>
              <ExternalLink className="h-3 w-3" />
            </a>
            <button
              onClick={() => navigateTo(`/tool/${tool.id}`)}
              className="rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-bold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 active:scale-95 cursor-pointer"
            >
              Learn More
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Active Category View Finder
  const getPageHeaderAndData = () => {
    switch (currentRoute) {
      case '/teaching':
        return {
          title: 'Teaching Assistance Portal',
          tagline: 'Design comprehensive lesson plans, differentiated materials, and dynamic classroom scripts.',
          tools: AI_TOOLS_DATA.filter(t => t.category === 'teaching'),
          workflowId: 'lesson-plan-wf'
        };
      case '/assessment':
        return {
          title: 'Assessment & Quiz Suite',
          tagline: 'Draft final diagnostic papers, automatic quizzes, homework trackers, and grading criteria sheets.',
          tools: AI_TOOLS_DATA.filter(t => t.category === 'assessment'),
          workflowId: null
        };
      case '/presentation':
        return {
          title: 'Presentation & Slides AI',
          tagline: 'Generate high-fidelity instructional visual decks and speaker guidelines instantly.',
          tools: AI_TOOLS_DATA.filter(t => t.category === 'presentation'),
          workflowId: null
        };
      case '/design':
        return {
          title: 'Graphic Design Studio',
          tagline: 'Customize gorgeous certificates, visual calendars, class calendars, and student notices.',
          tools: AI_TOOLS_DATA.filter(t => t.category === 'design'),
          workflowId: null
        };
      case '/image-generation':
        return {
          title: 'Educational Image Studio',
          tagline: 'Generate kid-safe cartoon flashcards, realistic biology assets, and illustrative assets.',
          tools: AI_TOOLS_DATA.filter(t => t.category === 'image-generation'),
          workflowId: null
        };
      case '/video-generation':
        return {
          title: 'Classroom Video Production',
          tagline: 'Simulate historic battles, showcase chemical reactions, or generate friendly speaking announcers.',
          tools: AI_TOOLS_DATA.filter(t => t.category === 'video-generation'),
          workflowId: null
        };
      case '/audio':
        return {
          title: 'Audio & Voice Synthesis',
          tagline: 'Convert listening test readings into pristine spoken voiceovers or narrate custom storybooks.',
          tools: AI_TOOLS_DATA.filter(t => t.category === 'audio'),
          workflowId: null
        };
      case '/research':
        return {
          title: 'Curriculum & Lit Research',
          tagline: 'Verify facts, scan peer-reviewed science databases, and prepare notes with verified sources.',
          tools: AI_TOOLS_DATA.filter(t => t.category === 'research'),
          workflowId: 'research-paper-wf'
        };
      case '/documents':
        return {
          title: 'OCR & Document Utilities',
          tagline: 'Scan physical printed books, summarize heavy text PDFs, split files, and translate papers.',
          tools: AI_TOOLS_DATA.filter(t => t.category === 'documents'),
          workflowId: null
        };
      default:
        return { title: '', tagline: '', tools: [], workflowId: null };
    }
  };

  const activeCategoryInfo = getPageHeaderAndData();

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-[#1E293B] antialiased flex flex-col">
      {/* Toast Alert Box */}
      {toastMessage && (
        <div id="toast-alert" className="fixed bottom-6 left-6 z-50 flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-xs font-bold text-white shadow-2xl animate-bounce">
          <Sparkles className="h-4 w-4 text-blue-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Header Navigation */}
      <TopNav 
        onNavigate={navigateTo} 
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        favoritesCount={bookmarkedTools.length + bookmarkedPrompts.length}
      />

      {/* Main Core Body (Sidebar + Content Stage) */}
      <div className="flex flex-1 relative">
        {/* Sidebar */}
        <Sidebar 
          currentRoute={currentRoute} 
          onNavigate={navigateTo} 
          isOpen={sidebarOpen}
          onToggleCollapse={() => setSidebarOpen(!sidebarOpen)}
          favoritesCount={bookmarkedTools.length + bookmarkedPrompts.length}
        />

        {/* Content Container Canvas */}
        <main id="main-content-canvas" className="flex-1 px-4 py-6 md:px-8 max-w-7xl mx-auto w-full flex flex-col">
          
          {/* --- ROUTE 1: HOME DASHBOARD (/) --- */}
          {currentRoute === '/' && (
            <div id="page-dashboard" className="space-y-8 animate-in fade-in duration-300">
              
              {/* Premium Hero Banner Card */}
              <div className="relative overflow-hidden rounded-[18px] bg-gradient-to-br from-[#2563EB] to-[#4F46E5] px-6 py-10 text-white shadow-lg shadow-blue-600/5 md:px-10 md:py-12">
                <div className="absolute top-0 right-0 h-48 w-48 rounded-full bg-white/5 blur-2xl"></div>
                <div className="absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-white/5 blur-xl"></div>
                
                <div className="relative max-w-2xl">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-100">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Welcome to SAFAL AI Workspace</span>
                  </div>
                  
                  <h1 className="mt-4 font-sans text-2xl font-black tracking-tight sm:text-4xl leading-tight">
                    Everything an AI-Powered Teacher Needs.
                  </h1>
                  
                  <p className="mt-3 text-sm font-semibold text-blue-100/90 leading-relaxed max-w-lg">
                    Access Nepal's first unified workspace containing carefully selected AI tools, custom prompts, and local CDC curriculum mapping. Spend less time planning, more time teaching.
                  </p>

                  {/* Dynamic Action Grid Shortcut Buttons */}
                  <div className="mt-6 flex flex-wrap gap-2.5">
                    <button 
                      onClick={() => navigateTo('/prompt-library')}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-blue-700 shadow-md transition hover:bg-slate-50 hover:scale-105 active:scale-95 cursor-pointer"
                    >
                      <BookOpen className="h-4 w-4" />
                      <span>Browse Prompts</span>
                    </button>
                    <button 
                      onClick={() => navigateTo('/curriculum')}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-blue-500/30 border border-blue-400/40 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-blue-500/40 hover:scale-105 active:scale-95 cursor-pointer"
                    >
                      <Map className="h-4 w-4" />
                      <span>Nepal CDC Syllabus</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Grid Section: Statistics + Quick Actions */}
              <div className="grid gap-6 md:grid-cols-3">
                
                {/* Visual Stats Card */}
                <div className="rounded-[18px] border border-[#F1F5F9] bg-white p-5 shadow-sm flex flex-col justify-between">
                  <div>
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Teacher Efficiency Statistics</h3>
                    <div className="mt-4 grid grid-cols-2 gap-4">
                      <div>
                        <span className="block text-2xl font-black text-blue-600">18+</span>
                        <span className="text-[10px] font-semibold text-slate-400 uppercase">Premium AI Tools</span>
                      </div>
                      <div>
                        <span className="block text-2xl font-black text-indigo-600">50+</span>
                        <span className="text-[10px] font-semibold text-slate-400 uppercase">Ready Prompts</span>
                      </div>
                      <div>
                        <span className="block text-2xl font-black text-cyan-600">2</span>
                        <span className="text-[10px] font-semibold text-slate-400 uppercase">Syllabus Maps</span>
                      </div>
                      <div>
                        <span className="block text-2xl font-black text-emerald-600">0</span>
                        <span className="text-[10px] font-semibold text-slate-400 uppercase">Cost for Teachers</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-5 border-t border-slate-50 pt-3 text-[10px] font-semibold text-slate-400 flex items-center gap-1.5">
                    <Info className="h-3.5 w-3.5 text-blue-500" />
                    <span>No subscription walls or setups.</span>
                  </div>
                </div>

                {/* Quick Launch Actions Card */}
                <div className="md:col-span-2 rounded-[18px] border border-[#F1F5F9] bg-white p-5 shadow-sm">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Quick Launch Educational Actions</h3>
                  <p className="text-[11px] font-medium text-slate-400 mt-1">Click to launch the recommended AI tool with ready prompts copyable instantly.</p>
                  
                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {[
                      { title: 'Generate Lesson Plan', tool: 'Google Gemini', url: 'https://gemini.google.com', color: 'bg-blue-50 text-blue-700' },
                      { title: 'Create Presentation Slides', tool: 'Gamma App', url: 'https://gamma.app', color: 'bg-indigo-50 text-indigo-700' },
                      { title: 'Generate Assessment Quiz', tool: 'Quizizz AI', url: 'https://quizizz.com', color: 'bg-purple-50 text-purple-700' },
                      { title: 'Research Curriculum Topics', tool: 'Perplexity AI', url: 'https://perplexity.ai', color: 'bg-emerald-50 text-emerald-700' },
                      { title: 'Create Class Worksheet', tool: 'ChatGPT', url: 'https://chatgpt.com', color: 'bg-amber-50 text-amber-700' },
                      { title: 'Design achievement Poster', tool: 'Canva Design', url: 'https://canva.com', color: 'bg-rose-50 text-rose-700' }
                    ].map((act, i) => (
                      <div key={i} className="flex items-center justify-between rounded-xl border border-slate-100 p-2.5 transition hover:border-blue-100 hover:bg-slate-50/50">
                        <div className="overflow-hidden">
                          <p className="text-xs font-bold text-slate-800 truncate">{act.title}</p>
                          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Recommended: {act.tool}</span>
                        </div>
                        <a 
                          href={act.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`rounded-lg px-2.5 py-1.5 text-[10px] font-bold shadow-sm transition hover:scale-105 active:scale-95 flex items-center gap-1 ${act.color}`}
                        >
                          <span>Launch</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recommended AI Tools Section */}
              <div>
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-sans text-lg font-bold text-slate-900 tracking-tight">Highly Recommended AI Tools</h2>
                    <p className="text-xs text-slate-500 mt-0.5">Top-rated AI applications selected for performance in modern classroom environments.</p>
                  </div>
                  <button 
                    onClick={() => navigateTo('/teaching')}
                    className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
                  >
                    View All Tools →
                  </button>
                </div>
                
                <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {AI_TOOLS_DATA.filter(t => ['gemini', 'notebooklm', 'gamma', 'canva', 'quizizz', 'perplexity'].includes(t.id)).map(tool => renderToolCard(tool))}
                </div>
              </div>

              {/* Teacher Productivity Tips & Latest Updates */}
              <div className="grid gap-6 md:grid-cols-2">
                
                {/* Teacher Productivity Tips Card */}
                <div className="rounded-[18px] border border-[#F1F5F9] bg-white p-5 shadow-sm">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Teacher Productivity Tips</h3>
                  <div className="mt-4 space-y-3">
                    {[
                      { title: 'The 5E Constructivist Strategy', text: 'Structure your Gemini prompts to divide lessons into Engage, Explore, Explain, Elaborate, and Evaluate. This ensures active, experiential learning.' },
                      { title: 'Combine Audio Narratives', text: 'Use NotebookLM to upload a curriculum PDF, generate a dual-host audio overview, and play it in the class to trigger auditory memory.' },
                      { title: 'Design Beautiful Handouts', text: 'Rather than black-and-white worksheets, use Canva for Education to download high-fidelity color sheets. Verification is 100% free for teachers.' }
                    ].map((tip, idx) => (
                      <div key={idx} className="rounded-xl border border-slate-50 bg-slate-50/40 p-3">
                        <p className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                          <CheckCircle className="h-4 w-4 text-emerald-500" />
                          <span>{tip.title}</span>
                        </p>
                        <p className="mt-1 text-[11px] font-medium text-slate-500 leading-relaxed">
                          {tip.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Latest AI Updates Quick Panel */}
                <div className="rounded-[18px] border border-[#F1F5F9] bg-white p-5 shadow-sm flex flex-col justify-between">
                  <div>
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Latest EdTech AI Updates</h3>
                    <div className="mt-4 space-y-3">
                      {AI_UPDATES_DATA.slice(0, 2).map((upd) => (
                        <div 
                          key={upd.id} 
                          onClick={() => navigateTo('/updates')}
                          className="group border-b border-slate-50 pb-3 last:border-0 last:pb-0 cursor-pointer"
                        >
                          <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[8px] font-bold text-blue-600 uppercase tracking-wider">
                            {upd.category}
                          </span>
                          <h4 className="mt-1 text-xs font-bold text-slate-800 group-hover:text-blue-600 transition truncate">
                            {upd.title}
                          </h4>
                          <p className="mt-0.5 text-[10px] text-slate-400 truncate leading-snug">{upd.summary}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <button 
                    onClick={() => navigateTo('/updates')}
                    className="mt-4 flex w-full items-center justify-center gap-1 rounded-xl bg-slate-50 py-2.5 text-xs font-bold text-slate-600 transition hover:bg-slate-100 active:scale-95"
                  >
                    <span>Read All AI Updates</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

            </div>
          )}


          {/* --- ROUTE 2: DYNAMIC CATEGORY PAGES (Teaching, Assessment, etc.) --- */}
          {['/teaching', '/assessment', '/presentation', '/design', '/image-generation', '/video-generation', '/audio', '/research', '/documents'].includes(currentRoute) && (
            <div id="page-category-view" className="space-y-6 animate-in fade-in duration-300">
              
              {/* Category Page Header Banner */}
              <div className="rounded-[18px] border border-[#F1F5F9] bg-white p-6 shadow-sm">
                <span className="text-[10px] font-bold tracking-widest uppercase text-blue-600">
                  SAFAL AI WORKSPACE MODULE
                </span>
                <h1 className="mt-1 font-sans text-xl font-bold text-slate-900 md:text-2xl tracking-tight">
                  {activeCategoryInfo.title}
                </h1>
                <p className="mt-1 text-xs font-medium text-slate-500 max-w-xl leading-relaxed">
                  {activeCategoryInfo.tagline}
                </p>
              </div>

              {/* Recommended Workflow Block */}
              {activeCategoryInfo.workflowId && (
                <div className="rounded-2xl border border-blue-50 bg-blue-50/30 p-5 shadow-sm">
                  {(() => {
                    const wf = WORKFLOWS_DATA.find(w => w.id === activeCategoryInfo.workflowId);
                    if (!wf) return null;
                    return (
                      <div id={`workflow-${wf.id}`}>
                        <div className="flex items-center gap-2">
                          <span className="rounded-full bg-blue-600 px-2.5 py-0.5 text-[9px] font-bold text-white uppercase tracking-wider">
                            Recommended Workflow
                          </span>
                          <span className="text-[10px] font-semibold text-slate-400">Step-by-step tutorial</span>
                        </div>
                        <h3 className="mt-2 text-xs font-bold text-slate-800">{wf.title}</h3>
                        <p className="text-[11px] font-medium text-slate-500 mt-0.5">{wf.description}</p>
                        
                        {/* Steps visual map */}
                        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 relative">
                          {wf.steps.map((st, idx) => (
                            <div key={st.stepNum} className="relative rounded-xl border border-slate-100 bg-white p-3 shadow-inner">
                              <span className="absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-600">
                                {st.stepNum}
                              </span>
                              <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block">
                                {st.toolName}
                              </span>
                              <p className="mt-1.5 text-xs font-bold text-slate-800 leading-snug">{st.action}</p>
                              <p className="mt-1 text-[10px] font-medium text-slate-500 leading-relaxed">{st.desc}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}

              {/* Dynamic Filtered Tools Grid */}
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {activeCategoryInfo.tools.length > 0 ? (
                  activeCategoryInfo.tools.map(tool => renderToolCard(tool))
                ) : (
                  <div className="col-span-full rounded-2xl border border-dashed border-slate-200 bg-white p-12 text-center">
                    <HeartCrack className="mx-auto h-10 w-10 text-slate-300 animate-pulse" />
                    <h3 className="mt-4 text-xs font-bold text-slate-800">No active tools in this category</h3>
                    <p className="mt-1 text-[11px] font-medium text-slate-500">Check back later as SAFAL AI adds more tools.</p>
                  </div>
                )}
              </div>

            </div>
          )}


          {/* --- ROUTE 3: NEPAL CURRICULUM (/curriculum) --- */}
          {currentRoute === '/curriculum' && (
            <div id="page-curriculum" className="space-y-6 animate-in fade-in duration-300">
              
              {/* Header Info */}
              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <span className="text-[10px] font-bold tracking-widest uppercase text-blue-600">
                  NATIONAL CDC MAPPING RESOURCE
                </span>
                <h1 className="mt-1 font-sans text-xl font-bold text-slate-900 md:text-2xl tracking-tight">
                  Nepal National Curriculum AI Explorer
                </h1>
                <p className="mt-1 text-xs font-medium text-slate-500 max-w-xl leading-relaxed">
                  Browse official curriculum chapters aligned with Nepal's Curriculum Development Centre (CDC). Select class parameters to view learning outcomes, lesson outlines, and assessment metrics.
                </p>
              </div>

              {/* Selector Bar */}
              <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm flex flex-wrap gap-4 items-center">
                
                {/* Select Class */}
                <div className="flex flex-col gap-1 flex-1 min-w-[120px]">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Select Class</label>
                  <select 
                    id="select-class-curriculum"
                    value={selectedClassId}
                    onChange={(e) => {
                      const clId = e.target.value;
                      setSelectedClassId(clId);
                      const targetClass = NEPAL_CURRICULUM_DATA.find(c => c.id === clId);
                      if (targetClass && targetClass.subjects.length > 0) {
                        setSelectedSubjectId(targetClass.subjects[0].id);
                        if (targetClass.subjects[0].chapters.length > 0) {
                          setSelectedChapterId(targetClass.subjects[0].chapters[0].id);
                        }
                      }
                    }}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 outline-none focus:border-blue-500 bg-white"
                  >
                    {NEPAL_CURRICULUM_DATA.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                {/* Select Subject */}
                <div className="flex flex-col gap-1 flex-1 min-w-[160px]">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Select Subject</label>
                  <select 
                    id="select-subject-curriculum"
                    value={selectedSubjectId}
                    onChange={(e) => {
                      const subId = e.target.value;
                      setSelectedSubjectId(subId);
                      const targetClass = NEPAL_CURRICULUM_DATA.find(c => c.id === selectedClassId);
                      const targetSub = targetClass?.subjects.find(s => s.id === subId);
                      if (targetSub && targetSub.chapters.length > 0) {
                        setSelectedChapterId(targetSub.chapters[0].id);
                      }
                    }}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 outline-none focus:border-blue-500 bg-white"
                  >
                    {NEPAL_CURRICULUM_DATA.find(c => c.id === selectedClassId)?.subjects.map(s => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>

                {/* Select Chapter */}
                <div className="flex flex-col gap-1 flex-1 min-w-[200px]">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Select Chapter</label>
                  <select 
                    id="select-chapter-curriculum"
                    value={selectedChapterId}
                    onChange={(e) => setSelectedChapterId(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 outline-none focus:border-blue-500 bg-white"
                  >
                    {NEPAL_CURRICULUM_DATA.find(c => c.id === selectedClassId)
                      ?.subjects.find(s => s.id === selectedSubjectId)
                      ?.chapters.map(ch => (
                        <option key={ch.id} value={ch.id}>{ch.title}</option>
                      ))}
                  </select>
                </div>

              </div>

              {/* Detailed Chapter Outcomes View */}
              {(() => {
                const classData = NEPAL_CURRICULUM_DATA.find(c => c.id === selectedClassId);
                const subData = classData?.subjects.find(s => s.id === selectedSubjectId);
                const chapData = subData?.chapters.find(ch => ch.id === selectedChapterId);

                if (!chapData) {
                  return (
                    <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-12 text-center">
                      <AlertCircle className="mx-auto h-10 w-10 text-slate-300" />
                      <p className="mt-4 text-xs font-bold text-slate-800">Select curriculum nodes to begin exploration</p>
                    </div>
                  );
                }

                const generatedPrompt = `Act as an expert high school Science teacher in Nepal. Create a 45-minute lesson plan for ${classData?.name} ${subData?.name} on the topic of "${chapData.title}". Include 3 collaborative hands-on activities, expected student misconceptions, and evaluate based on these outcomes: ${chapData.outcomes.join(', ')}.`;

                return (
                  <div className="grid gap-6 md:grid-cols-3">
                    {/* Left Column: Outcomes & Guides */}
                    <div className="md:col-span-2 space-y-6">
                      
                      {/* Learning Outcomes */}
                      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Specific Learning Outcomes</h3>
                        <div className="mt-4 space-y-2.5">
                          {chapData.outcomes.map((out, i) => (
                            <div key={i} className="flex items-start gap-3 text-xs font-medium text-slate-700">
                              <CheckCircle className="h-4.5 w-4.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                              <p className="leading-relaxed">{out}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Pedagogy Teacher Guide */}
                      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Suggested Classroom Pedagogy Guide</h3>
                        <p className="mt-3 text-xs font-medium text-slate-600 leading-relaxed italic border-l-2 border-blue-500 pl-3">
                          {chapData.teachingGuide}
                        </p>
                      </div>

                      {/* Assessor evaluation Guide */}
                      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Evaluation & Formative Assessor Guide</h3>
                        <p className="mt-3 text-xs font-medium text-slate-600 leading-relaxed italic border-l-2 border-emerald-500 pl-3">
                          {chapData.assessmentGuide}
                        </p>
                      </div>

                    </div>

                    {/* Right Column: AI Prompt Assistant for this Chapter */}
                    <div className="space-y-6">
                      
                      <div className="rounded-2xl border border-blue-100 bg-blue-50/40 p-5 shadow-sm">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-500/20">
                          <Sparkles className="h-5 w-5 animate-pulse" />
                        </div>
                        
                        <h3 className="mt-4 font-sans text-sm font-bold text-slate-800 tracking-tight">
                          CDC Lesson Plan prompt Creator
                        </h3>
                        
                        <p className="mt-1.5 text-[11px] font-medium text-slate-500 leading-relaxed">
                          We have automatically generated a professional pedagogy prompt mapped specifically to this chapter’s official outcomes. Click to copy and run in Gemini!
                        </p>

                        <div className="mt-4 rounded-xl border border-blue-100 bg-white p-3 text-[10px] font-medium text-blue-900 leading-relaxed shadow-inner">
                          "{generatedPrompt}"
                        </div>

                        {/* Action buttons */}
                        <div className="mt-4 flex flex-col gap-2">
                          <button
                            onClick={() => copyText(generatedPrompt, 'curr-pr-cop', 'CDC mapped prompt copied!')}
                            className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-blue-600 py-2.5 text-xs font-bold text-white shadow-md shadow-blue-500/10 transition hover:bg-blue-700 active:scale-95 cursor-pointer"
                          >
                            <Copy className="h-4 w-4" />
                            <span>Copy Prompt</span>
                          </button>
                          
                          <a
                            href="https://gemini.google.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-blue-200 bg-white py-2.5 text-xs font-bold text-blue-600 transition hover:bg-blue-50 cursor-pointer"
                          >
                            <span>Open Google Gemini</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>

                      {/* Official materials list */}
                      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Required Reference Materials</h3>
                        <div className="mt-4 space-y-2">
                          {chapData.resources.map((res, i) => (
                            <div key={i} className="flex items-center gap-2 rounded-lg bg-slate-50 p-2 border border-slate-100">
                              <BookOpenText className="h-4 w-4 text-slate-400" />
                              <span className="text-[11px] font-semibold text-slate-700 truncate">{res}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>
                );
              })()}

            </div>
          )}


          {/* --- ROUTE 4: TEACHER PROMPT LIBRARY (/prompt-library) --- */}
          {currentRoute === '/prompt-library' && (
            <div id="page-prompts" className="space-y-6 animate-in fade-in duration-300">
              
              {/* Header Info */}
              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <span className="text-[10px] font-bold tracking-widest uppercase text-blue-600">
                  SAFAL AI EDUCATION CORE
                </span>
                <h1 className="mt-1 font-sans text-xl font-bold text-slate-900 md:text-2xl tracking-tight">
                  Teacher Custom Prompt Library
                </h1>
                <p className="mt-1 text-xs font-medium text-slate-500 max-w-xl leading-relaxed">
                  Browse a curated catalog of high-performing, pre-tested prompts ready for copy/pasting. Designed to bypass AI hallucinations and produce detailed classroom materials instantly.
                </p>
              </div>

              {/* Horizontal Chips Filter Category */}
              <div className="flex flex-wrap gap-1.5 border-b border-slate-100 pb-4">
                {['All', 'Lesson Plan', 'Question Paper', 'Presentation', 'Homework', 'Reports', 'Teaching Activities', 'Administration', 'Certificate', 'Notice'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActivePromptCategory(cat)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide transition active:scale-95 cursor-pointer
                      ${activePromptCategory === cat 
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10' 
                        : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Prompts Cards Grid */}
              <div className="grid gap-6 md:grid-cols-2">
                {PROMPTS_DATA.filter(p => activePromptCategory === 'All' || p.category === activePromptCategory).map((prompt) => {
                  const isBookmarked = bookmarkedPrompts.includes(prompt.id);
                  return (
                    <div 
                      key={prompt.id} 
                      id={`prompt-card-${prompt.id}`}
                      className="group flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-300 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-500/5"
                    >
                      <div>
                        {/* Header Row */}
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[8px] font-bold text-slate-500 uppercase tracking-wider">
                              {prompt.category}
                            </span>
                            <h4 className="mt-1.5 font-sans text-sm font-bold text-slate-800 tracking-tight group-hover:text-blue-600 transition">
                              {prompt.title}
                            </h4>
                          </div>

                          <button
                            onClick={() => togglePromptBookmark(prompt.id)}
                            className={`rounded-lg p-1.5 transition active:scale-90 cursor-pointer
                              ${isBookmarked ? 'text-rose-500 bg-rose-50' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'}`}
                          >
                            <Bookmark className="h-4 w-4 fill-current" />
                          </button>
                        </div>

                        {/* Prompt code block card */}
                        <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50 p-4 relative shadow-inner">
                          <p className="text-[11px] font-medium text-slate-600 leading-relaxed font-mono whitespace-pre-line text-left">
                            {prompt.promptText}
                          </p>
                          
                          {/* Inside block indicators */}
                          <div className="mt-3 flex items-center gap-1 text-[8px] font-bold tracking-wider text-amber-600 uppercase bg-amber-50 rounded-md px-2 py-0.5 w-max">
                            <span>REPLACE BRACKETS [LIKE THIS] BEFORE RUNNING</span>
                          </div>
                        </div>
                      </div>

                      {/* Footer Row */}
                      <div className="mt-5 border-t border-slate-50 pt-3 flex flex-wrap items-center justify-between gap-3">
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                          Recommended: <span className="text-blue-600 font-extrabold">{prompt.recommendedTool}</span>
                        </span>

                        <div className="flex gap-2">
                          <button
                            onClick={() => copyText(prompt.promptText, prompt.id, 'Prompt template copied!')}
                            className="flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-1.5 text-[10px] font-bold text-blue-600 transition hover:bg-blue-100 active:scale-95 cursor-pointer"
                          >
                            {copiedId === prompt.id ? (
                              <>
                                <Check className="h-3 w-3 text-emerald-600" />
                                <span className="text-emerald-700">Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                <span>Copy Prompt</span>
                              </>
                            )}
                          </button>

                          <button
                            onClick={() => navigateTo(`/tool/${prompt.recommendedToolId}`)}
                            className="rounded-lg border border-slate-200 px-3 py-1.5 text-[10px] font-bold text-slate-500 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 transition active:scale-95 cursor-pointer"
                          >
                            View Guide
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          )}


          {/* --- ROUTE 5: LEARNING ACADEMY (/academy) --- */}
          {currentRoute === '/academy' && (
            <div id="page-academy" className="space-y-6 animate-in fade-in duration-300">
              
              {/* Header Info */}
              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <span className="text-[10px] font-bold tracking-widest uppercase text-blue-600">
                  TEACHER TRAINING INSTITUTE
                </span>
                <h1 className="mt-1 font-sans text-xl font-bold text-slate-900 md:text-2xl tracking-tight">
                  SAFAL Teacher AI Academy
                </h1>
                <p className="mt-1 text-xs font-medium text-slate-500 max-w-xl leading-relaxed">
                  Earn simulated professional certifications in AI Pedagogy. Study micro-lessons on Large Language Models, prompt engineering frameworks, and image design.
                </p>
              </div>

              {/* Sub Route: Active Lesson Reader View */}
              {activeCourseId ? (
                (() => {
                  const course = COURSES_DATA.find(c => c.id === activeCourseId);
                  if (!course) return null;
                  const activeLesson = course.modules[activeLessonIndex];
                  const isLessonCompleted = completedLessons.includes(activeLesson.id);
                  const totalLessonsCount = course.modules.length;
                  const completedLessonsInCourse = course.modules.filter(m => completedLessons.includes(m.id)).length;
                  const isCourseCertified = completedLessonsInCourse === totalLessonsCount;

                  return (
                    <div id="academy-reader" className="grid gap-6 md:grid-cols-3">
                      
                      {/* Left Navigation bar: Lessons index */}
                      <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm space-y-3">
                        <button
                          onClick={() => setActiveCourseId(null)}
                          className="flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline mb-4 cursor-pointer"
                        >
                          <ChevronLeft className="h-4 w-4" />
                          <span>Back to Courses</span>
                        </button>

                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">
                          Lessons Syllabus:
                        </span>

                        <div className="space-y-1">
                          {course.modules.map((mod, i) => {
                            const isThisCompleted = completedLessons.includes(mod.id);
                            return (
                              <button
                                key={mod.id}
                                onClick={() => setActiveLessonIndex(i)}
                                className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-xs text-left font-semibold transition cursor-pointer
                                  ${activeLessonIndex === i 
                                    ? 'bg-blue-50 text-blue-700' 
                                    : 'hover:bg-slate-50 text-slate-600'}`}
                              >
                                <div className="flex items-start gap-2.5">
                                  <span className="text-[10px] text-slate-400 mt-0.5">0{i+1}</span>
                                  <span className="leading-snug">{mod.title}</span>
                                </div>
                                {isThisCompleted && (
                                  <CheckCircle className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {/* Graduation Card */}
                        {isCourseCertified && (
                          <div className="mt-6 rounded-xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 p-4 text-center">
                            <Award className="mx-auto h-8 w-8 text-amber-500 animate-bounce" />
                            <h4 className="mt-2 text-xs font-bold text-amber-800">Syllabus Certified!</h4>
                            <p className="mt-1 text-[10px] font-semibold text-amber-700 leading-snug">
                              Congratulations! You have completed all lessons in this module.
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Right panel: Active Lesson content text */}
                      <div className="md:col-span-2 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm space-y-6">
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[9px] font-bold text-blue-600 uppercase tracking-wider bg-blue-50 px-2 py-0.5 rounded-full">
                              Module Lesson {activeLessonIndex + 1} of {totalLessonsCount}
                            </span>
                            <span className="text-[10px] text-slate-400 font-semibold">{activeLesson.duration} reading time</span>
                          </div>
                          
                          <h2 className="mt-2 font-sans text-lg font-bold text-slate-800">
                            {activeLesson.title}
                          </h2>
                        </div>

                        {/* Content text */}
                        <div className="prose prose-sm prose-slate max-w-none text-xs font-semibold text-slate-600 leading-relaxed border-l-2 border-slate-100 pl-4 whitespace-pre-line">
                          {activeLesson.content}
                        </div>

                        {/* Finish trigger controls */}
                        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-50 pt-4">
                          <button
                            onClick={() => toggleLessonComplete(activeLesson.id)}
                            className={`flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold transition active:scale-95 cursor-pointer
                              ${isLessonCompleted 
                                ? 'bg-emerald-50 border border-emerald-200 text-emerald-700' 
                                : 'bg-blue-600 text-white hover:bg-blue-700'}`}
                          >
                            <CheckCircle className="h-4.5 w-4.5" />
                            <span>{isLessonCompleted ? 'Completed' : 'Mark Complete'}</span>
                          </button>

                          <div className="flex gap-2">
                            <button
                              disabled={activeLessonIndex === 0}
                              onClick={() => setActiveLessonIndex(prev => prev - 1)}
                              className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                            >
                              Previous Lesson
                            </button>
                            <button
                              disabled={activeLessonIndex === totalLessonsCount - 1}
                              onClick={() => setActiveLessonIndex(prev => prev + 1)}
                              className="rounded-lg bg-slate-800 px-3 py-2 text-xs font-semibold text-white transition hover:bg-slate-900 disabled:opacity-40 cursor-pointer"
                            >
                              Next Lesson
                            </button>
                          </div>
                        </div>

                      </div>

                    </div>
                  );
                })()
              ) : (
                /* Course Cards Catalog Grid list */
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {COURSES_DATA.map((course) => {
                    const completedInThis = course.modules.filter(m => completedLessons.includes(m.id)).length;
                    const totalModulesInThis = course.modules.length;
                    const isCompleted = completedInThis === totalModulesInThis && totalModulesInThis > 0;
                    const progressPercent = totalModulesInThis > 0 ? Math.round((completedInThis / totalModulesInThis) * 100) : 0;

                    return (
                      <div 
                        key={course.id} 
                        className="group flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-xl"
                      >
                        <div>
                          <div className="flex items-start justify-between">
                            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[8px] font-bold text-slate-500 uppercase tracking-wider">
                              {course.category}
                            </span>
                            {isCompleted && (
                              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[8px] font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-0.5">
                                <Award className="h-3 w-3" />
                                <span>Certified</span>
                              </span>
                            )}
                          </div>

                          <h3 className="mt-3 font-sans text-sm font-bold text-slate-800 tracking-tight group-hover:text-blue-600 transition">
                            {course.title}
                          </h3>

                          <p className="mt-2 text-xs font-semibold text-slate-400 leading-relaxed line-clamp-3">
                            {course.description}
                          </p>

                          {/* Progress bar */}
                          <div className="mt-5 space-y-1">
                            <div className="flex items-center justify-between text-[10px] font-bold text-slate-400">
                              <span>Progress ({completedInThis}/{totalModulesInThis})</span>
                              <span>{progressPercent}%</span>
                            </div>
                            <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                              <div 
                                className="h-full bg-blue-600 transition-all duration-500"
                                style={{ width: `${progressPercent}%` }}
                              ></div>
                            </div>
                          </div>
                        </div>

                        {/* Action launch */}
                        <div className="mt-5 flex items-center justify-between border-t border-slate-50 pt-3 text-[10px] font-bold text-slate-400">
                          <div className="flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" />
                            <span>{course.duration}</span>
                          </div>
                          <button
                            onClick={() => {
                              setActiveCourseId(course.id);
                              setActiveLessonIndex(0);
                            }}
                            className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs text-white transition hover:bg-blue-700 active:scale-95 cursor-pointer"
                          >
                            Start Study
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

            </div>
          )}


          {/* --- ROUTE 6: SAVED FAVORITES (/favorites) --- */}
          {currentRoute === '/favorites' && (
            <div id="page-favorites" className="space-y-6 animate-in fade-in duration-300">
              
              {/* Header info */}
              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <span className="text-[10px] font-bold tracking-widest uppercase text-blue-600">
                  YOUR CUSTOMIZED PORTAL
                </span>
                <h1 className="mt-1 font-sans text-xl font-bold text-slate-900 md:text-2xl tracking-tight">
                  Saved Educational Favorites
                </h1>
                <p className="mt-1 text-xs font-medium text-slate-500 max-w-xl leading-relaxed">
                  Access all of your custom-bookmarked AI applications and specialized prompt cards from one single place. Saved items persist safely in your browser cache.
                </p>
              </div>

              {/* Favorites subdivision: Bookmarked Tools */}
              <div className="space-y-4">
                <h2 className="font-sans text-sm font-bold text-slate-400 uppercase tracking-wider">Bookmarked AI Applications ({bookmarkedTools.length})</h2>
                {bookmarkedTools.length > 0 ? (
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {AI_TOOLS_DATA.filter(t => bookmarkedTools.includes(t.id)).map(tool => renderToolCard(tool))}
                  </div>
                ) : (
                  <div className="rounded-xl border border-dashed border-slate-200 bg-white p-8 text-center text-slate-500">
                    <HeartCrack className="mx-auto h-8 w-8 text-slate-300 animate-pulse" />
                    <p className="mt-2 text-xs font-semibold">No favorite tools saved yet.</p>
                    <p className="text-[10px] text-slate-400">Click the heart icon on any tool card across modules to save.</p>
                  </div>
                )}
              </div>

              {/* Favorites subdivision: Bookmarked Prompts */}
              <div className="space-y-4 pt-6">
                <h2 className="font-sans text-sm font-bold text-slate-400 uppercase tracking-wider">Bookmarked Custom Prompts ({bookmarkedPrompts.length})</h2>
                {bookmarkedPrompts.length > 0 ? (
                  <div className="grid gap-6 md:grid-cols-2">
                    {PROMPTS_DATA.filter(p => bookmarkedPrompts.includes(p.id)).map((prompt) => (
                      <div 
                        key={prompt.id} 
                        className="group flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:shadow-lg"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[8px] font-bold text-slate-500 uppercase tracking-wider">
                                {prompt.category}
                              </span>
                              <h4 className="mt-1.5 font-sans text-sm font-bold text-slate-800 tracking-tight">
                                {prompt.title}
                              </h4>
                            </div>
                            <button
                              onClick={() => togglePromptBookmark(prompt.id)}
                              className="text-rose-500 bg-rose-50 rounded-lg p-1.5 transition active:scale-90 cursor-pointer"
                            >
                              <Bookmark className="h-4 w-4 fill-current" />
                            </button>
                          </div>

                          <div className="mt-4 rounded-xl border border-slate-50 bg-slate-50 p-3">
                            <p className="text-[10px] font-medium text-slate-600 leading-relaxed font-mono">
                              {prompt.promptText}
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 border-t border-slate-50 pt-3 flex items-center justify-between">
                          <span className="text-[9px] font-bold text-slate-400 uppercase">
                            Recommended: {prompt.recommendedTool}
                          </span>
                          <button
                            onClick={() => copyText(prompt.promptText, prompt.id, 'Prompt copied!')}
                            className="flex items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-1.5 text-[10px] font-bold text-blue-600 hover:bg-blue-100 transition active:scale-95 cursor-pointer"
                          >
                            <Copy className="h-3 w-3" />
                            <span>Copy Prompt</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-xl border border-dashed border-slate-200 bg-white p-8 text-center text-slate-500">
                    <HeartCrack className="mx-auto h-8 w-8 text-slate-300 animate-pulse" />
                    <p className="mt-2 text-xs font-semibold">No favorite prompts saved yet.</p>
                    <p className="text-[10px] text-slate-400">Browse the Teacher Prompt Library and click the flag icon to save.</p>
                  </div>
                )}
              </div>

            </div>
          )}


          {/* --- ROUTE 7: LATEST AI UPDATES (/updates) --- */}
          {currentRoute === '/updates' && (
            <div id="page-updates" className="space-y-6 animate-in fade-in duration-300">
              
              {/* Header Info */}
              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <span className="text-[10px] font-bold tracking-widest uppercase text-blue-600">
                  EDTECH AI NEWS FEED
                </span>
                <h1 className="mt-1 font-sans text-xl font-bold text-slate-900 md:text-2xl tracking-tight">
                  Latest Educational AI Updates
                </h1>
                <p className="mt-1 text-xs font-medium text-slate-500 max-w-xl leading-relaxed">
                  Stay updated with international artificial intelligence breakthroughs and local school initiatives compiled by the SAFAL AI team in Kathmandu.
                </p>
              </div>

              {/* News list */}
              <div className="space-y-6">
                {AI_UPDATES_DATA.map((upd) => (
                  <div key={upd.id} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[8px] font-bold text-blue-600 uppercase tracking-wider">
                          {upd.category}
                        </span>
                        <span className="text-[10px] font-semibold text-slate-400">{upd.date}</span>
                      </div>
                      <span className="text-[10px] font-bold text-slate-400">{upd.readTime}</span>
                    </div>

                    <h2 className="font-sans text-base font-bold text-slate-800 md:text-lg tracking-tight">
                      {upd.title}
                    </h2>

                    <p className="text-xs font-bold text-slate-500 leading-relaxed border-l-2 border-blue-500 pl-3">
                      {upd.summary}
                    </p>

                    <p className="text-xs font-semibold text-slate-600 leading-relaxed whitespace-pre-line">
                      {upd.content}
                    </p>
                  </div>
                ))}
              </div>

            </div>
          )}


          {/* --- ROUTE 8: SETTINGS PAGE (/settings) --- */}
          {currentRoute === '/settings' && (
            <div id="page-settings" className="space-y-6 animate-in fade-in duration-300">
              
              {/* Header info */}
              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <span className="text-[10px] font-bold tracking-widest uppercase text-blue-600">
                  SYSTEM PREFERENCES
                </span>
                <h1 className="mt-1 font-sans text-xl font-bold text-slate-900 md:text-2xl tracking-tight">
                  Settings & Profile
                </h1>
                <p className="mt-1 text-xs font-medium text-slate-500 max-w-xl leading-relaxed">
                  Configure localized school credentials, save bookmarks, or review legal credits for SAFAL AI & Innovation Centre Kathmandu.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                {/* Left block: Profile Editor */}
                <div className="md:col-span-2 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm space-y-4">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Edit School & Teacher Profile</h3>
                  
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Teacher Full Name</label>
                      <input
                        id="setting-profile-name"
                        type="text"
                        value={teacherProfile.name}
                        onChange={(e) => setTeacherProfile({...teacherProfile, name: e.target.value})}
                        className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 outline-none focus:border-blue-500 bg-slate-50"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Viber Email/Alert Address</label>
                      <input
                        id="setting-profile-email"
                        type="email"
                        value={teacherProfile.email}
                        onChange={(e) => setTeacherProfile({...teacherProfile, email: e.target.value})}
                        className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 outline-none focus:border-blue-500 bg-slate-50"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">School / Organization Name</label>
                      <input
                        id="setting-profile-school"
                        type="text"
                        value={teacherProfile.school}
                        onChange={(e) => setTeacherProfile({...teacherProfile, school: e.target.value})}
                        className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 outline-none focus:border-blue-500 bg-slate-50"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">District (e.g. Kathmandu, Lalitpur)</label>
                      <input
                        id="setting-profile-district"
                        type="text"
                        value={teacherProfile.district}
                        onChange={(e) => setTeacherProfile({...teacherProfile, district: e.target.value})}
                        className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 outline-none focus:border-blue-500 bg-slate-50"
                      />
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      localStorage.setItem('safal_teacher_profile', JSON.stringify(teacherProfile));
                      showToast('Teacher profile settings saved successfully!');
                    }}
                    className="mt-4 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-blue-500/10 transition hover:bg-blue-700 active:scale-95 cursor-pointer"
                  >
                    Save Changes
                  </button>
                </div>

                {/* Right block: Legal Credits & Organization details */}
                <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm space-y-4">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Developer & Vision Credits</h3>
                  
                  <div className="space-y-3">
                    <div className="rounded-xl bg-slate-50 p-3 border border-slate-100">
                      <span className="text-[8px] font-bold text-slate-400 uppercase">DEVELOPED BY</span>
                      <p className="text-xs font-bold text-slate-800">SAFAL AI & Innovation Centre</p>
                      <p className="text-[10px] font-semibold text-slate-500 leading-relaxed">Kathmandu, Nepal</p>
                    </div>

                    <div className="rounded-xl bg-slate-50 p-3 border border-slate-100">
                      <span className="text-[8px] font-bold text-slate-400 uppercase">FOUNDER & PRODUCT VISION</span>
                      <p className="text-xs font-bold text-blue-600">Ishwor Dhungana</p>
                      <p className="text-[10px] font-semibold text-slate-500 leading-relaxed">Pioneering classroom EdTech solutions for high schools in Nepal.</p>
                    </div>

                    <div className="rounded-xl bg-slate-50 p-3 border border-slate-100">
                      <span className="text-[8px] font-bold text-slate-400 uppercase">FUTURE FEATURES PIPELINE</span>
                      <ul className="mt-1 space-y-1 text-[10px] font-semibold text-slate-600">
                        <li>• School Admin Analytics Dashboard</li>
                        <li>• Teacher-to-Teacher Prompt Marketplace</li>
                        <li>• Student Homework Review Portals</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}


          {/* --- ROUTE 9: DEDICATED TOOL DETAIL PAGE (/tool/:id) --- */}
          {currentRoute === '/tool' && activeTool && (
            <div id="page-tool-detail" className="space-y-6 animate-in fade-in duration-300">
              
              {/* Top back navigation breadcrumb */}
              <button
                onClick={() => navigateTo(`/${activeTool.category}`)}
                className="flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Back to {activeTool.category.toUpperCase()} tools</span>
              </button>

              {/* Main split details workspace */}
              <div className="grid gap-6 md:grid-cols-3">
                {/* Left Columns: Tool info, Pros/Cons, Ready Prompts */}
                <div className="md:col-span-2 space-y-6">
                  
                  {/* Tool Primary Details Card */}
                  <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 font-sans text-2xl font-black text-blue-600 shadow-md">
                          {activeTool.name[0]}
                        </div>
                        <div>
                          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[8px] font-bold text-slate-500 uppercase tracking-wider">
                            {activeTool.category}
                          </span>
                          <h1 className="font-sans text-xl font-black text-slate-900 tracking-tight md:text-2xl mt-1">
                            {activeTool.name}
                          </h1>
                        </div>
                      </div>

                      {/* Launch & Favorite Buttons */}
                      <div className="flex gap-2">
                        <button
                          onClick={() => toggleToolBookmark(activeTool.id)}
                          className={`rounded-xl border p-2.5 transition active:scale-90 cursor-pointer
                            ${bookmarkedTools.includes(activeTool.id) 
                              ? 'text-rose-500 bg-rose-50 border-rose-200' 
                              : 'text-slate-400 border-slate-200 hover:bg-slate-50 hover:text-slate-600'}`}
                        >
                          <Heart className="h-5 w-5 fill-current" />
                        </button>
                        <a
                          href={activeTool.launchUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-blue-500/15 transition hover:bg-blue-700"
                        >
                          <span>Launch {activeTool.name}</span>
                          <ExternalLink className="h-4.5 w-4.5" />
                        </a>
                      </div>
                    </div>

                    {/* Long Description */}
                    <p className="mt-5 text-xs font-medium text-slate-500 leading-relaxed">
                      {activeTool.description}
                    </p>

                    {/* Custom Pricing/Difficulty tags */}
                    <div className="mt-5 flex gap-4 border-t border-slate-50 pt-4">
                      <div>
                        <span className="block text-[10px] font-bold text-slate-400 uppercase">PRICING TIERS</span>
                        <span className="text-xs font-bold text-slate-700">{activeTool.pricing}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] font-bold text-slate-400 uppercase">LEARNING CURVE</span>
                        <span className="text-xs font-bold text-slate-700">{activeTool.difficulty} level</span>
                      </div>
                      <div>
                        <span className="block text-[10px] font-bold text-slate-400 uppercase">BEST FOR</span>
                        <span className="text-xs font-semibold text-slate-700">{activeTool.bestFor}</span>
                      </div>
                    </div>
                  </div>

                  {/* Advantage & Limitations Analysis Card */}
                  <div className="grid gap-6 sm:grid-cols-2">
                    
                    {/* Advantages Pros */}
                    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm space-y-3">
                      <h3 className="text-xs font-bold text-emerald-700 bg-emerald-50 rounded-md px-2.5 py-1 w-max uppercase tracking-wider">Pros for Teachers</h3>
                      <ul className="space-y-2 text-xs font-medium text-slate-600">
                        {activeTool.pros.map((pro, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-emerald-500 font-bold">✔</span>
                            <span className="leading-relaxed">{pro}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Cons/Limitations */}
                    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm space-y-3">
                      <h3 className="text-xs font-bold text-amber-700 bg-amber-50 rounded-md px-2.5 py-1 w-max uppercase tracking-wider">Cons & Limitations</h3>
                      <ul className="space-y-2 text-xs font-medium text-slate-600">
                        {activeTool.cons.map((con, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-amber-500 font-bold">⚠</span>
                            <span className="leading-relaxed">{con}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>

                  {/* Copyable Prompts for this Tool */}
                  <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm space-y-4">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Ready Classroom Prompt Templates</h3>
                    <div className="space-y-3">
                      {activeTool.readyPrompts.map((prText, i) => (
                        <div key={i} className="rounded-xl border border-slate-100 bg-slate-50 p-4 relative group">
                          <p className="text-xs font-medium text-slate-600 leading-relaxed font-mono whitespace-pre-line text-left">
                            {prText}
                          </p>
                          <button
                            onClick={() => copyText(prText, `pr-tool-d-${i}`, 'Prompt template copied!')}
                            className="absolute top-2 right-2 rounded-lg bg-white border border-slate-200 p-1.5 text-slate-500 hover:bg-blue-50 hover:text-blue-600 opacity-0 group-hover:opacity-100 transition active:scale-90 cursor-pointer"
                            title="Copy Prompt"
                          >
                            {copiedId === `pr-tool-d-${i}` ? (
                              <Check className="h-3.5 w-3.5 text-emerald-600" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Right Columns: Interactive tutorials & video placeholder */}
                <div className="space-y-6">
                  
                  {/* Tutorial step guide */}
                  <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm space-y-3">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Step-by-step Tutorial</h3>
                    <p className="text-xs font-medium text-slate-600 leading-relaxed whitespace-pre-line">
                      {activeTool.tutorial}
                    </p>
                  </div>

                  {/* Video tutorial placeholder */}
                  <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Video Walkthrough</h3>
                    <div className="relative overflow-hidden rounded-xl bg-slate-900 border border-slate-800 text-white shadow-inner aspect-video flex items-center justify-center group cursor-pointer">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
                      <Play className="h-10 w-10 text-white group-hover:scale-110 transition duration-300 z-20" />
                      <div className="absolute bottom-3 left-3 right-3 z-20">
                        <p className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">Tutorial Overview</p>
                        <p className="text-[11px] font-semibold text-white/90 truncate leading-snug">
                          {activeTool.videoPlaceholder}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Related Tools suggestions */}
                  <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Related Educational Tools</h3>
                    <div className="space-y-2">
                      {AI_TOOLS_DATA.filter(t => t.category === activeTool.category && t.id !== activeTool.id).slice(0, 3).map((rel) => (
                        <div 
                          key={rel.id}
                          onClick={() => navigateTo(`/tool/${rel.id}`)}
                          className="flex items-center gap-3 rounded-xl border border-slate-100 p-2.5 hover:border-blue-100 hover:bg-slate-50/50 cursor-pointer transition"
                        >
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-xs font-black text-blue-600">
                            {rel.name[0]}
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-800 truncate">{rel.name}</p>
                            <span className="text-[9px] font-bold text-slate-400 uppercase">{rel.pricing}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>

            </div>
          )}

        </main>
      </div>

      {/* Interactive Floating AI Assistant */}
      <AIAssistant />

      {/* Universal footer bar */}
      <Footer />
    </div>
  );
}
