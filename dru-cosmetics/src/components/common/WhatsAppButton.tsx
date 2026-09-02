'use client';

import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-end flex-col gap-2">
      {showTooltip && (
        <div className="relative bg-white text-gray-800 text-xs font-semibold py-2 px-3.5 rounded-2xl border border-editorial-border flex items-center gap-2 animate-bounce">
          <span>Need beauty advice? Chat with us!</span>
          <button
            onClick={() => setShowTooltip(false)}
            className="text-gray-400 hover:text-gray-600 p-0.5"
            aria-label="Close tooltip"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-white transform rotate-45 border-r border-b border-editorial-border"></div>
        </div>
      )}

      <a
        href="https://wa.me/233540572716?text=Hello%20DS%20Beauty%20Care!%20I'm%20interested%20in%20your%20skincare%20products."
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center w-14 h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full border-2 border-white hover:scale-110 active:scale-95 transition-all duration-200"
        aria-label="Chat on WhatsApp (0540572716)"
      >
        <span className="absolute w-full h-full rounded-full bg-emerald-400 animate-ping opacity-40"></span>
        <MessageCircle className="w-7 h-7 relative z-10" />
      </a>
    </div>
  );
}
