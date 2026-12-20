'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Award,
  Building2,
  Bus,
  CarFront,
  CheckCircle2,
  Clock,
  FileCheck2,
  Globe,
  Headphones,
  LayoutDashboard,
  MapPin,
  MessageCircle,
  Plane,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  UserCheck,
  Users,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import AiConciergeWidget from '@/components/AiConciergeWidget';
import { COMPANY_INFO, DESTINATIONS, SERVICES } from '@/data/keeptravel';

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  Globe: <Globe className="w-5 h-5 text-[#00AEEF]" />,
  Sparkles: <Sparkles className="w-5 h-5 text-[#00AEEF]" />,
  Plane: <Plane className="w-5 h-5 text-[#00AEEF]" />,
  FileCheck2: <FileCheck2 className="w-5 h-5 text-[#00AEEF]" />,
  Building2: <Building2 className="w-5 h-5 text-[#00AEEF]" />,
  CarFront: <CarFront className="w-5 h-5 text-[#00AEEF]" />,
  Bus: <Bus className="w-5 h-5 text-[#00AEEF]" />,
  UserCheck: <UserCheck className="w-5 h-5 text-[#00AEEF]" />,
  Headphones: <Headphones className="w-5 h-5 text-[#00AEEF]" />,
};

const WHY_CHOOSE = [
  '10+ Years of Travel Industry Experience',
  '5,000+ Happy Pakistani Travelers',
  '4.9-Star Verified Customer Rating',
  'Carefully Curated Travel Itineraries',
  'Personally Vetted 4★ & 5★ Hotels',
  'Trained Bilingual Tour Guides',
  'Budget-Conscious Tour Packages',
  '24/7 International Travel Assistance',
];

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [chatOpen, setChatOpen] = useState(false);
  const [prefillPrompt, setPrefillPrompt] = useState<string | null>(null);

  const filteredDestinations = DESTINATIONS.filter((d) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      d.country.toLowerCase().includes(q) ||
      d.cities.toLowerCase().includes(q) ||
      d.title.toLowerCase().includes(q)
    );
  });

  function handleAskAboutDestination(country: string, title: string) {
    setPrefillPrompt(`I am interested in ${country} (${title}). Please share package and visa details.`);
    setChatOpen(true);
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F234B]">
      <Navbar activePage="home" onOpenChat={() => setChatOpen(true)} />

      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F8FC] via-white to-white border-b border-[#E2EBF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 lg:py-20 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#C7DCF2] shadow-xs text-xs font-semibold text-[#0F234B]">
              <ShieldCheck className="w-4 h-4 text-[#00AEEF]" />
              <span>Licensed &amp; IATA-Registered Travel Agency • Rawalpindi</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0F234B] leading-[1.12]">
              Hassle-Free International Travel,{' '}
              <span className="text-[#00AEEF]">24/7 AI Concierge</span> &amp; Curated Tours
            </h1>

            <p className="text-base sm:text-lg text-[#0F234B]/75 max-w-2xl leading-relaxed">
              {COMPANY_INFO.mission} Serving Pakistani travelers for over 10 years with complete
              tour packages, airline tickets, visa assistance, and vetted 4★ &amp; 5★ hotels.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setChatOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0F234B] hover:bg-[#17356E] text-white font-semibold text-sm shadow-md transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#00AEEF]" />
                <span>Chat with 24/7 AI Travel Agent</span>
              </button>
              <Link
                href="/admin"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-[#F4F8FC] text-[#0F234B] font-semibold text-sm border border-[#C7DCF2] shadow-xs transition-all"
              >
                <LayoutDashboard className="w-4 h-4 text-[#00AEEF]" />
                <span>Open Staff CRM &amp; Visa OS</span>
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 max-w-lg">
              <div className="bg-white rounded-xl p-3.5 border border-[#E2EBF5] shadow-xs">
                <div className="text-xl sm:text-2xl font-extrabold text-[#0F234B]">10+ Yrs</div>
                <div className="text-xs text-[#0F234B]/65 font-medium">Industry Experience</div>
              </div>
              <div className="bg-white rounded-xl p-3.5 border border-[#E2EBF5] shadow-xs">
                <div className="text-xl sm:text-2xl font-extrabold text-[#0F234B]">5,000+</div>
                <div className="text-xs text-[#0F234B]/65 font-medium">Happy Travelers</div>
              </div>
              <div className="bg-white rounded-xl p-3.5 border border-[#E2EBF5] shadow-xs">
                <div className="text-xl sm:text-2xl font-extrabold text-[#00AEEF]">4.9 ★</div>
                <div className="text-xs text-[#0F234B]/65 font-medium">Customer Rating</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-[#D4E4F4] shadow-xl p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-[#E2EBF5] pb-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#00AEEF]">
                    Interactive Prototype
                  </span>
                  <h2 className="text-lg font-bold text-[#0F234B]">
                    What This System Solves
                  </h2>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#E8F6FD] text-[#0088C7] text-xs font-semibold">
                  Sample Data
                </span>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-[#F4F8FC] border border-[#E2EBF5]">
                  <MessageCircle className="w-5 h-5 text-[#00AEEF] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#0F234B]">24/7 WhatsApp &amp; Web Replies</div>
                    <p className="text-xs text-[#0F234B]/70">
                      Captures inquiries after 7 PM &amp; Sundays in English, Urdu &amp; Roman Urdu.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-xl bg-[#F4F8FC] border border-[#E2EBF5]">
                  <FileCheck2 className="w-5 h-5 text-[#00AEEF] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#0F234B]">Automated Visa Checklist Tracker</div>
                    <p className="text-xs text-[#0F234B]/70">
                      Tracks Passports, CNIC, Bank Statements &amp; FRC per traveler in one click.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-xl bg-[#F4F8FC] border border-[#E2EBF5]">
                  <Users className="w-5 h-5 text-[#00AEEF] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#0F234B]">Real-Time Staff CRM Pipeline</div>
                    <p className="text-xs text-[#0F234B]/70">
                      Every AI chat automatically creates a lead inside the Staff CRM Dashboard.
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setChatOpen(true)}
                className="w-full py-3 rounded-xl bg-[#00AEEF] hover:bg-[#0097D1] text-white font-bold text-sm transition-colors cursor-pointer"
              >
                Try Live AI Booking Demo Now →
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="destinations" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#00AEEF]">
              International Destinations
            </span>
            <h2 className="text-3xl font-extrabold text-[#0F234B] mt-1">
              Explore Curated Tour Packages
            </h2>
            <p className="text-sm text-[#0F234B]/70 mt-1">
              Asia, Central Asia &amp; Middle East • Prices shown are editable sample demo rates.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#0F234B]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Baku, Dubai, Turkey..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F4F8FC] border border-[#D4E4F4] text-sm text-[#0F234B] placeholder:text-[#0F234B]/45 focus:outline-none focus:border-[#00AEEF]"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredDestinations.map((pkg) => (
            <div
              key={pkg.id}
              className="group bg-white rounded-2xl border border-[#E2EBF5] overflow-hidden shadow-xs hover:shadow-lg hover:border-[#00AEEF]/60 transition-all flex flex-col"
            >
              <div className="relative h-44 overflow-hidden bg-[#F4F8FC]">
                <img
                  src={pkg.imageUrl}
                  alt={`${pkg.country} - ${pkg.cities}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-[#0F234B] text-[11px] font-bold shadow-xs">
                  {pkg.badge}
                </div>
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#0F234B]/90 text-white text-[11px] font-semibold">
                  {pkg.hotelTier}
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col">
                <div className="flex items-center justify-between text-xs text-[#0088C7] font-bold uppercase tracking-wide">
                  <span>{pkg.country}</span>
                  <span>{pkg.duration}</span>
                </div>
                <h3 className="text-base font-extrabold text-[#0F234B] mt-1">{pkg.cities}</h3>
                <p className="text-xs text-[#0F234B]/65 mb-3">{pkg.visaType}</p>

                <ul className="space-y-1.5 mb-4 flex-1">
                  {pkg.highlights.slice(0, 3).map((h) => (
                    <li key={h} className="flex items-start gap-1.5 text-xs text-[#0F234B]/80">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#00AEEF] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 border-t border-[#E2EBF5] flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[10px] uppercase text-[#0F234B]/55 font-semibold">
                      Sample Rate
                    </div>
                    <div className="text-sm font-extrabold text-[#0F234B]">
                      PKR {pkg.samplePricePkr.toLocaleString()}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAskAboutDestination(pkg.country, pkg.title)}
                    className="px-3.5 py-2 rounded-lg bg-[#0F234B] hover:bg-[#00AEEF] text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Ask AI / Book
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="bg-[#F4F8FC] border-y border-[#E2EBF5] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#00AEEF]">
              Complete Travel Coverage
            </span>
            <h2 className="text-3xl font-extrabold text-[#0F234B] mt-1">
              End-to-End Services Under One Roof
            </h2>
            <p className="text-sm text-[#0F234B]/70 mt-2">
              From your first flight ticket and visa file to airport pickup and guided sightseeing.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((svc) => (
              <div
                key={svc.id}
                className="bg-white rounded-2xl p-5 border border-[#E2EBF5] shadow-xs hover:border-[#00AEEF]/60 transition-colors flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-[#E8F6FD] flex items-center justify-center shrink-0">
                  {SERVICE_ICONS[svc.iconName]}
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#0F234B]">{svc.name}</h3>
                  <p className="text-xs sm:text-sm text-[#0F234B]/70 mt-1 leading-relaxed">
                    {svc.details}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="why-us" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 w-full">
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E2EBF5] p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00AEEF]">
              <Award className="w-4 h-4" />
              <span>Why Customers Choose KeepTravel</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F234B] mt-2 mb-6">
              Trusted by 5,000+ Pakistani Travelers
            </h2>
            <div className="grid sm:grid-cols-2 gap-3.5">
              {WHY_CHOOSE.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F4F8FC] border border-[#E2EBF5]"
                >
                  <Star className="w-4 h-4 text-[#00AEEF] shrink-0 fill-[#00AEEF]" />
                  <span className="text-sm font-semibold text-[#0F234B]">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div
            id="office"
            className="lg:col-span-5 bg-[#0F234B] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-lg"
          >
            <div className="space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-[#00AEEF]/20 border border-[#00AEEF]/40 text-[#00AEEF] text-xs font-bold">
                Head Office • Rawalpindi
              </span>
              <h3 className="text-2xl font-extrabold">Visit KeepTravel International</h3>
              <div className="space-y-3 text-sm text-white/85 pt-2">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#00AEEF] shrink-0 mt-0.5" />
                  <span>{COMPANY_INFO.officeAddress}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#00AEEF] shrink-0 mt-0.5" />
                  <div>
                    <div>Office Hours: {COMPANY_INFO.officeHours}</div>
                    <div className="text-[#00AEEF] font-semibold mt-0.5">
                      AI &amp; WhatsApp Desk: {COMPANY_INFO.supportHours}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-white/15 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setChatOpen(true)}
                className="flex-1 py-3 px-4 rounded-xl bg-[#00AEEF] hover:bg-[#0097D1] text-white font-bold text-sm transition-colors cursor-pointer"
              >
                Start AI Inquiry
              </button>
              <Link
                href="/admin"
                className="py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition-colors"
              >
                Staff CRM →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="mt-auto border-t border-[#E2EBF5] bg-[#F4F8FC] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#0F234B]/65">
          <div>
            © {new Date().getFullYear()} KeepTravel International • Licensed &amp; IATA-Registered
            Travel Agency (Interactive Demo Prototype)
          </div>
          <div className="flex items-center gap-4">
            <Link href="/admin" className="font-semibold text-[#0F234B] hover:text-[#00AEEF]">
              Staff CRM &amp; Visa OS
            </Link>
            <button
              type="button"
              onClick={() => setChatOpen(true)}
              className="font-semibold text-[#0088C7] hover:underline cursor-pointer"
            >
              24/7 AI Concierge
            </button>
          </div>
        </div>
      </footer>

      <AiConciergeWidget
        isOpen={chatOpen}
        onOpen={() => setChatOpen(true)}
        onClose={() => setChatOpen(false)}
        prefillPrompt={prefillPrompt}
        onClearPrefill={() => setPrefillPrompt(null)}
      />
    </div>
  );
}
