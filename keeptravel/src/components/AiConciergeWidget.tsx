'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Bot,
  CheckCircle2,
  MessageSquare,
  RotateCcw,
  Send,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import type { ChatMessage } from '@/data/keeptravel';

interface ConciergeState {
  destination?: string;
  travelers?: number;
  travelDates?: string;
  budgetPkr?: string;
  visaNeeded?: boolean;
  customerName?: string;
  phone?: string;
  submittedRef?: string;
}

interface AiConciergeWidgetProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
  prefillPrompt?: string | null;
  onClearPrefill?: () => void;
}

const INITIAL_MESSAGE: ChatMessage = {
  role: 'assistant',
  content:
    'Assalam-o-Alaikum! Welcome to **KeepTravel International** (Rawalpindi). I am your 24/7 AI Travel Concierge.\n\nAsk me in **English or Roman Urdu** about Baku, Dubai, Turkey, Uzbekistan, Malaysia, Thailand, Georgia, or Egypt!',
  timestamp: 'Now',
};

const QUICK_PROMPTS = [
  'Baku 5 days tour chahiye 2 logon ke liye',
  'Turkey honeymoon package & visa details',
  'Dubai family tour for 4 in Jan',
];

export default function AiConciergeWidget({
  isOpen,
  onClose,
  onOpen,
  prefillPrompt,
  onClearPrefill,
}: AiConciergeWidgetProps) {
  const [channel, setChannel] = useState<'web' | 'whatsapp'>('web');
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [state, setState] = useState<ConciergeState>({});
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  useEffect(() => {
    if (prefillPrompt && isOpen) {
      void sendMessage(prefillPrompt);
      onClearPrefill?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefillPrompt, isOpen]);

  async function sendMessage(textToSend?: string) {
    const text = (textToSend ?? input).trim();
    if (!text || loading) return;

    const nowTime = new Date().toLocaleTimeString('en-PK', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const userMsg: ChatMessage = { role: 'user', content: text, timestamp: nowTime };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          state,
          history: nextHistory,
          channel,
        }),
      });
      const data = await res.json();
      const botMsg: ChatMessage = {
        role: 'assistant',
        content:
          data.reply ||
          'Thank you! Please share your destination, travel dates, and WhatsApp number.',
        timestamp: new Date().toLocaleTimeString('en-PK', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };
      setMessages((prev) => [...prev, botMsg]);
      if (data.state) setState(data.state);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: 'Connection hiccup—please try sending your message again.',
          timestamp: nowTime,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function resetChat() {
    setMessages([INITIAL_MESSAGE]);
    setState({});
    setInput('');
  }

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={onOpen}
        aria-label="Open 24/7 AI Travel Concierge"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-full bg-[#0F234B] text-white shadow-xl hover:bg-[#17356E] transition-all border-2 border-[#00AEEF] cursor-pointer group"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00AEEF] opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-[#00AEEF]" />
        </span>
        <span className="font-semibold text-sm">24/7 AI Travel Concierge</span>
        <MessageSquare className="w-4 h-4 text-[#00AEEF] group-hover:scale-110 transition-transform" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[420px] h-[600px] max-h-[85vh] bg-white rounded-2xl shadow-2xl border border-[#D4E4F4] flex flex-col overflow-hidden">
      <div className="bg-[#0F234B] text-white px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#00AEEF]/20 border border-[#00AEEF]/50 flex items-center justify-center">
            <Bot className="w-5 h-5 text-[#00AEEF]" />
          </div>
          <div>
            <div className="text-sm font-bold leading-tight flex items-center gap-1.5">
              KeepTravel AI
              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#00AEEF] text-[#0F234B]">
                24/7 LIVE
              </span>
            </div>
            <p className="text-[11px] text-white/75">English • Urdu • Roman Urdu</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={resetChat}
            title="Reset Demo Chat"
            className="p-1.5 rounded-lg hover:bg-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            title="Minimize"
            className="p-1.5 rounded-lg hover:bg-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="bg-[#F4F8FC] px-3 py-2 border-b border-[#E2EBF5] flex items-center justify-between gap-2">
        <div className="flex items-center gap-1 bg-white p-0.5 rounded-lg border border-[#D4E4F4] w-full">
          <button
            type="button"
            onClick={() => setChannel('web')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
              channel === 'web'
                ? 'bg-[#0F234B] text-white'
                : 'text-[#0F234B]/70 hover:text-[#0F234B]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Web Concierge
          </button>
          <button
            type="button"
            onClick={() => setChannel('whatsapp')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
              channel === 'whatsapp'
                ? 'bg-[#00AEEF] text-white'
                : 'text-[#0F234B]/70 hover:text-[#0F234B]'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            WhatsApp Preview
          </button>
        </div>
      </div>

      {(state.destination || state.travelers || state.submittedRef) && (
        <div className="bg-[#E8F6FD] px-3 py-2 border-b border-[#C5E7F9] flex flex-wrap items-center gap-1.5 text-[11px]">
          {state.destination && (
            <span className="px-2 py-0.5 rounded-full bg-white text-[#0F234B] font-semibold border border-[#B3DDF5]">
              {state.destination}
            </span>
          )}
          {state.travelers && (
            <span className="px-2 py-0.5 rounded-full bg-white text-[#0F234B] font-semibold border border-[#B3DDF5]">
              {state.travelers} Pax
            </span>
          )}
          {state.travelDates && (
            <span className="px-2 py-0.5 rounded-full bg-white text-[#0F234B] font-semibold border border-[#B3DDF5]">
              {state.travelDates}
            </span>
          )}
          {state.submittedRef && (
            <Link
              href="/admin"
              className="ml-auto inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#0F234B] text-white font-semibold hover:bg-[#17356E]"
            >
              <CheckCircle2 className="w-3 h-3 text-[#00AEEF]" />
              {state.submittedRef} → View CRM
            </Link>
          )}
        </div>
      )}

      <div
        className={`flex-1 overflow-y-auto p-4 space-y-3 ${
          channel === 'whatsapp' ? 'bg-[#EDF4FB]' : 'bg-white'
        }`}
      >
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed whitespace-pre-line shadow-xs ${
                m.role === 'user'
                  ? 'bg-[#0F234B] text-white rounded-br-sm'
                  : 'bg-[#F4F8FC] text-[#0F234B] border border-[#D7E6F5] rounded-bl-sm'
              }`}
            >
              {m.content.split('**').map((part, i) =>
                i % 2 === 1 ? (
                  <strong key={i} className="font-bold">
                    {part}
                  </strong>
                ) : (
                  <span key={i}>{part}</span>
                )
              )}
            </div>
            <span className="text-[10px] text-[#0F234B]/45 mt-1 px-1">{m.timestamp}</span>
          </div>
        ))}
        {loading && (
          <div className="flex items-start">
            <div className="bg-[#F4F8FC] border border-[#D7E6F5] rounded-2xl px-3.5 py-2 text-xs text-[#0F234B]/70">
              Typing reply...
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {messages.length <= 2 && (
        <div className="px-3 py-2 bg-[#F8FBFF] border-t border-[#E2EBF5] flex flex-wrap gap-1.5">
          {QUICK_PROMPTS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => void sendMessage(q)}
              className="text-[11px] px-2.5 py-1 rounded-full bg-white border border-[#C7DCF2] text-[#0F234B] hover:border-[#00AEEF] hover:text-[#0088C7] transition-colors cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          void sendMessage();
        }}
        className="p-3 bg-white border-t border-[#E2EBF5] flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type destination, dates, or name & phone..."
          className="flex-1 text-sm px-3.5 py-2.5 rounded-xl bg-[#F4F8FC] border border-[#D4E4F4] text-[#0F234B] placeholder:text-[#0F234B]/45 focus:outline-none focus:border-[#00AEEF]"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          aria-label="Send message"
          className="p-2.5 rounded-xl bg-[#00AEEF] hover:bg-[#0097D1] disabled:opacity-50 text-white transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
