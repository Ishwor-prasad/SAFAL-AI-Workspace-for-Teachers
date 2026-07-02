/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sparkles, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="app-footer" className="mt-auto border-t border-slate-100 bg-white py-8 px-4 text-center text-slate-500">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          {/* Logo credits */}
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <Sparkles className="h-3.5 w-3.5" />
            </div>
            <span className="font-sans text-xs font-bold text-slate-700">
              SAFAL AI & Innovation Centre
            </span>
          </div>

          {/* Core Founder attribution */}
          <div className="flex flex-col text-center text-[11px] md:text-right leading-relaxed">
            <p className="font-semibold text-slate-600">
              Founder & Product Vision: <span className="font-bold text-blue-600">Ishwor Dhungana</span>
            </p>
            <p className="text-slate-400">
              Kathmandu, Nepal
            </p>
          </div>
        </div>

        {/* Legal bar */}
        <div className="mt-6 flex flex-col items-center justify-between border-t border-slate-50 pt-4 text-[10px] text-slate-400 sm:flex-row">
          <p>© 2026 SAFAL AI & Innovation Centre. All Rights Reserved.</p>
          <div className="mt-2 flex items-center gap-1.5 sm:mt-0">
            <span>Made with</span>
            <Heart className="h-3 w-3 fill-rose-500 text-rose-500 animate-pulse" />
            <span>for Educators in Nepal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
