'use client';

import React from 'react';
import Link from 'next/link';
import { LayoutDashboard, MessageCircle, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  onOpenChat?: () => void;
  activePage?: 'home' | 'admin';
}

export default function Navbar({ onOpenChat, activePage = 'home' }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 h-[72px] w-full bg-white/95 backdrop-blur border-b border-[#E2EBF5] shadow-xs">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <img
            src="/images/keep-travel-logo.svg"
            alt="KeepTravel International"
            className="h-9 sm:h-10 w-auto object-contain"
          />
          <span className="hidden md:inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F4F8FC] text-[#0F234B] border border-[#D7E6F5]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#00AEEF]" />
            IATA Registered
          </span>
        </Link>

        {activePage === 'home' ? (
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#0F234B]/80">
            <a href="#destinations" className="hover:text-[#00AEEF] transition-colors whitespace-nowrap">
              Destinations
            </a>
            <a href="#services" className="hover:text-[#00AEEF] transition-colors whitespace-nowrap">
              Services
            </a>
            <a href="#why-us" className="hover:text-[#00AEEF] transition-colors whitespace-nowrap">
              Why KeepTravel
            </a>
            <a href="#office" className="hover:text-[#00AEEF] transition-colors whitespace-nowrap">
              Rawalpindi Office
            </a>
          </nav>
        ) : (
          <div className="hidden md:flex items-center gap-2 text-sm font-semibold text-[#0F234B]">
            <span className="px-3 py-1 rounded-full bg-[#E8F6FD] text-[#0088C7] text-xs">
              Live Staff CRM &amp; Visa Operations OS
            </span>
          </div>
        )}

        <div className="flex items-center gap-2.5 shrink-0">
          {activePage === 'home' ? (
            <>
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold text-[#0F234B] bg-[#F4F8FC] hover:bg-[#E5F0FA] border border-[#D4E4F4] transition-colors whitespace-nowrap"
              >
                <LayoutDashboard className="w-4 h-4 text-[#00AEEF]" />
                <span>Staff CRM</span>
              </Link>
              <button
                type="button"
                onClick={onOpenChat}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold text-white bg-[#0F234B] hover:bg-[#17356E] shadow-sm transition-colors whitespace-nowrap cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#00AEEF]" />
                <span>24/7 AI Concierge</span>
              </button>
            </>
          ) : (
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold text-white bg-[#0F234B] hover:bg-[#17356E] transition-colors whitespace-nowrap"
            >
              <span>View Customer Portal</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
