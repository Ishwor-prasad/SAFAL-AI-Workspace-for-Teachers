/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Search, Bell, Sparkles, BookOpen, User, Menu, ChevronDown, CheckCircle } from 'lucide-react';
import { AITool, Prompt } from '../types';
import { AI_TOOLS_DATA } from '../data/tools';
import { PROMPTS_DATA } from '../data/prompts';

interface TopNavProps {
  onNavigate: (route: string, params?: any) => void;
  onToggleSidebar: () => void;
  favoritesCount: number;
}

export default function TopNav({ onNavigate, onToggleSidebar, favoritesCount }: TopNavProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchDropdown(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter tools and prompts based on query
  const filteredTools = searchQuery.trim()
    ? AI_TOOLS_DATA.filter(t =>
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.bestFor.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 4)
    : [];

  const filteredPrompts = searchQuery.trim()
    ? PROMPTS_DATA.filter(p =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.promptText.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 4)
    : [];

  const handleSearchResultClick = (route: string, params?: any) => {
    onNavigate(route, params);
    setSearchQuery('');
    setShowSearchDropdown(false);
  };

  const notificationItems = [
    { id: 1, title: 'Welcome to SAFAL AI Workspace!', desc: 'Everything an AI-powered teacher needs is now fully live.', date: 'Just now', unread: true },
    { id: 2, title: 'New Course Added', desc: 'Unlock "Professional Prompt Engineering for Teachers" in Academy.', date: '1 hour ago', unread: true },
    { id: 3, title: 'Viber Group Notice', desc: 'Copy the notice templates under the Notice tab in prompts.', date: 'Yesterday', unread: false }
  ];

  return (
    <header id="top-nav" className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white px-6 shadow-sm">
      {/* Left section: Hamburger (mobile) + Brand logo */}
      <div className="flex items-center gap-3">
        <button
          id="btn-sidebar-toggle"
          onClick={onToggleSidebar}
          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-50 active:bg-slate-100 lg:hidden"
          aria-label="Toggle Sidebar"
        >
          <Menu className="h-6 w-6" />
        </button>

        <div 
          onClick={() => onNavigate('/')}
          className="flex cursor-pointer items-center gap-2"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-500/20">
            <Sparkles className="h-5 w-5 animate-pulse" />
          </div>
          <div className="flex flex-col">
            <span className="font-sans text-base font-bold tracking-tight text-slate-900 md:text-lg">
              SAFAL AI <span className="text-blue-600">Workspace</span>
            </span>
            <span className="hidden text-[9px] font-medium tracking-wide text-slate-400 sm:block">
              EVERYTHING AN AI-POWERED TEACHER NEEDS
            </span>
          </div>
        </div>
      </div>

      {/* Center: Global Search Bar */}
      <div ref={searchRef} className="relative mx-4 hidden max-w-md flex-1 md:block">
        <div className="relative">
          <Search className="absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
          <input
            id="global-search-input"
            type="text"
            placeholder="Search Lesson Plans, MCQ, Gemini, PPT..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowSearchDropdown(true);
            }}
            onFocus={() => setShowSearchDropdown(true)}
            className="h-9 w-full rounded-full border-0 bg-[#F1F5F9] pl-10 pr-4 text-sm font-medium text-[#1E293B] transition-all placeholder:text-slate-400 hover:bg-[#E2E8F0]/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* Live Search Dropdown */}
        {showSearchDropdown && searchQuery.trim() && (
          <div id="search-dropdown" className="absolute top-11 left-0 z-50 w-full rounded-2xl border border-slate-100 bg-white p-2 shadow-xl ring-1 ring-black/5">
            {filteredTools.length === 0 && filteredPrompts.length === 0 ? (
              <div className="py-6 text-center">
                <p className="text-xs font-semibold text-slate-400">No tools or templates found for "{searchQuery}"</p>
                <p className="mt-1 text-[10px] text-slate-400">Try searching for "Gemini", "Lesson", "Quiz", or "Certificate"</p>
              </div>
            ) : (
              <div className="max-h-[360px] overflow-y-auto">
                {filteredTools.length > 0 && (
                  <div className="mb-2">
                    <p className="px-3 py-1 text-[10px] font-bold tracking-wider text-slate-400 uppercase">Recommended AI Tools</p>
                    <div className="space-y-1">
                      {filteredTools.map((tool) => (
                        <button
                          key={tool.id}
                          onClick={() => handleSearchResultClick(`/tool/${tool.id}`, { id: tool.id })}
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-xs transition hover:bg-blue-50/50"
                        >
                          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600 font-bold">
                            {tool.name[0]}
                          </div>
                          <div className="flex-1 overflow-hidden">
                            <p className="font-semibold text-slate-800">{tool.name}</p>
                            <p className="truncate text-[10px] text-slate-400">{tool.description}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {filteredPrompts.length > 0 && (
                  <div>
                    <p className="border-t border-slate-50 px-3 pt-2 pb-1 text-[10px] font-bold tracking-wider text-slate-400 uppercase">Interactive Prompts</p>
                    <div className="space-y-1">
                      {filteredPrompts.map((prompt) => (
                        <button
                          key={prompt.id}
                          onClick={() => handleSearchResultClick('/prompt-library')}
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-xs transition hover:bg-blue-50/50"
                        >
                          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                            <BookOpen className="h-3.5 w-3.5" />
                          </div>
                          <div className="flex-1 overflow-hidden">
                            <p className="font-semibold text-slate-800">{prompt.title}</p>
                            <p className="truncate text-[10px] text-slate-400">{prompt.category} • {prompt.promptText}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Right side: Notifications + Favorites counter + Profile */}
      <div className="flex items-center gap-3">
        {/* Favorites Quick Button */}
        <button
          onClick={() => onNavigate('/favorites')}
          className="relative flex h-9 items-center gap-1.5 rounded-full border border-rose-100 bg-rose-50/40 px-3 text-rose-600 transition hover:bg-rose-50 hover:text-rose-700 active:scale-95"
          title="View Favorites"
        >
          <span className="text-xs font-semibold">Favorites</span>
          {favoritesCount > 0 && (
            <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-rose-500 px-1 text-[9px] font-bold text-white leading-none">
              {favoritesCount}
            </span>
          )}
        </button>

        {/* Notifications Icon and Menu */}
        <div ref={notifRef} className="relative">
          <button
            id="btn-notif"
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-slate-100 text-slate-500 transition hover:bg-slate-50 hover:text-slate-700 active:scale-95"
          >
            <Bell className="h-4.5 w-4.5" />
            <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-blue-600 animate-ping"></span>
            <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-blue-600"></span>
          </button>

          {showNotifications && (
            <div id="notif-menu" className="absolute right-0 top-11 z-50 w-72 rounded-2xl border border-slate-100 bg-white p-1 shadow-xl ring-1 ring-black/5">
              <div className="flex items-center justify-between border-b border-slate-50 p-3">
                <span className="text-xs font-bold text-slate-800">Notifications</span>
                <span className="text-[10px] text-blue-600 font-semibold cursor-pointer hover:underline">Mark all read</span>
              </div>
              <div className="divide-y divide-slate-50 max-h-64 overflow-y-auto">
                {notificationItems.map((item) => (
                  <div key={item.id} className="p-3 hover:bg-slate-50/50 cursor-pointer transition">
                    <div className="flex items-start justify-between gap-2">
                      <span className={`text-xs font-semibold ${item.unread ? 'text-slate-900' : 'text-slate-600'}`}>{item.title}</span>
                      {item.unread && <span className="h-1.5 w-1.5 rounded-full bg-blue-600 mt-1 flex-shrink-0"></span>}
                    </div>
                    <p className="mt-0.5 text-[10px] text-slate-400 leading-normal">{item.desc}</p>
                    <span className="mt-1 block text-[8px] text-slate-400">{item.date}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User profile details */}
        <div 
          onClick={() => onNavigate('/settings')}
          className="flex cursor-pointer items-center gap-2 rounded-full bg-slate-50 p-1 pr-3 transition hover:bg-slate-100 active:scale-95"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-100 text-blue-700 font-bold text-xs shadow-inner">
            ID
          </div>
          <div className="hidden flex-col text-left leading-none sm:flex">
            <span className="text-xs font-bold text-slate-800">Ishwor Dhungana</span>
            <span className="text-[9px] font-medium text-slate-400">Founder & Vision</span>
          </div>
          <ChevronDown className="h-3 w-3 text-slate-400 hidden sm:block" />
        </div>
      </div>
    </header>
  );
}
