/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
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
  BookOpen, 
  GraduationCap, 
  Heart, 
  Rss, 
  Settings,
  ChevronLeft,
  ChevronRight,
  Sparkles
} from 'lucide-react';

interface SidebarProps {
  currentRoute: string;
  onNavigate: (route: string, params?: any) => void;
  isOpen: boolean;
  onToggleCollapse: () => void;
  favoritesCount: number;
}

export default function Sidebar({ currentRoute, onNavigate, isOpen, onToggleCollapse, favoritesCount }: SidebarProps) {
  // Navigation Menu Definitions
  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, route: '/' },
    { name: 'Teaching Assistance', icon: BookOpenCheck, route: '/teaching', badge: 'Popular' },
    { name: 'Assessment & Quiz', icon: ClipboardCheck, route: '/assessment' },
    { name: 'Presentation Creator', icon: Presentation, route: '/presentation' },
    { name: 'Graphic Design', icon: Palette, route: '/design' },
    { name: 'Image Generation', icon: Camera, route: '/image-generation' },
    { name: 'Video Generation', icon: Video, route: '/video-generation', badge: 'Hot' },
    { name: 'Audio & Voice', icon: Mic, route: '/audio' },
    { name: 'Educational Research', icon: SearchCode, route: '/research' },
    { name: 'Document Assistant', icon: FileText, route: '/documents' },
    { name: 'Nepal Curriculum', icon: Map, route: '/curriculum', badge: 'Featured' },
    { name: 'Teacher Prompt Library', icon: BookOpen, route: '/prompt-library' },
    { name: 'Learning Academy', icon: GraduationCap, route: '/academy' },
    { name: 'Saved Favorites', icon: Heart, route: '/favorites', count: favoritesCount },
    { name: 'Latest AI Updates', icon: Rss, route: '/updates' },
    { name: 'Settings & Profile', icon: Settings, route: '/settings' }
  ];

  return (
    <aside 
      id="sidebar"
      className={`fixed top-16 bottom-0 left-0 z-30 flex flex-col border-r border-slate-200 bg-white transition-all duration-300 ease-in-out
        ${isOpen ? 'w-[240px]' : 'w-16'} 
        md:sticky md:top-16 md:h-[calc(100vh-64px)]`}
    >
      {/* Scrollable Navigation Items */}
      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1.5 scrollbar-thin">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentRoute === item.route;
          return (
            <button
              key={item.name}
              id={`sidebar-item-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => onNavigate(item.route)}
              className={`group flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold tracking-wide transition-all duration-150 cursor-pointer
                ${isActive 
                  ? 'bg-[#EFF6FF] text-[#2563EB]' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'}`}
            >
              <div className="flex items-center gap-2.5 overflow-hidden">
                <Icon className={`h-4.5 w-4.5 flex-shrink-0 transition-transform group-hover:scale-105 duration-150
                  ${isActive ? 'text-[#2563EB]' : 'text-slate-400 group-hover:text-[#2563EB]'}`} 
                />
                <span className={`truncate transition-all duration-150 ${isOpen ? 'opacity-100' : 'opacity-0 md:w-0'}`}>
                  {item.name}
                </span>
              </div>

              {/* Badges or counters */}
              {isOpen && (
                <>
                  {item.badge && (
                    <span className={`rounded-full px-1.5 py-0.5 text-[8px] font-bold leading-none tracking-wider uppercase
                      ${item.badge === 'Hot' ? 'bg-rose-50 text-rose-600' : 
                        item.badge === 'Featured' ? 'bg-purple-50 text-purple-600' : 
                        'bg-blue-50 text-blue-600 group-hover:bg-blue-100/50'}`}>
                      {item.badge}
                    </span>
                  )}
                  {item.count !== undefined && item.count > 0 && (
                    <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold leading-none
                      ${isActive ? 'bg-[#2563EB] text-white' : 'bg-rose-50 text-rose-600'}`}>
                      {item.count}
                    </span>
                  )}
                </>
              )}
            </button>
          );
        })}
      </nav>

      {/* Collapse Trigger Footer Toggle Button */}
      <div className="hidden border-t border-slate-100 p-3 md:block">
        <button
          id="btn-sidebar-collapse"
          onClick={onToggleCollapse}
          className="flex h-8 w-full items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
          title={isOpen ? 'Collapse Sidebar' : 'Expand Sidebar'}
        >
          {isOpen ? (
            <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-wider uppercase text-slate-400">
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>Collapse</span>
            </div>
          ) : (
            <ChevronRight className="h-3.5 w-3.5" />
          )}
        </button>
      </div>
    </aside>
  );
}
