import { NextRequest, NextResponse } from 'next/server';
import { DESTINATIONS, ChatMessage } from '@/data/keeptravel';
import { createInquiry } from '@/lib/store';

export interface ConciergeState {
  destination?: string;
  travelers?: number;
  travelDates?: string;
  budgetPkr?: string;
  visaNeeded?: boolean;
  customerName?: string;
  phone?: string;
  submittedRef?: string;
}

function detectRomanUrduOrUrdu(text: string): boolean {
  const lower = text.toLowerCase();
  const markers = [
    'chahiye',
    'chahye',
    'batao',
    'bataein',
    'kitne',
    'kitna',
    'logon',
    'log',
    'banday',
    'salam',
    'assalam',
    'ji',
    'haan',
    'han',
    'nahi',
    'mera',
    'meri',
    'hum',
    'bhi',
    'ka',
    'ke',
    'ki',
    'mein',
    'paise',
    'kharcha',
  ];
  return markers.some((m) => new RegExp(`\\b${m}\\b`, 'i').test(lower)) || /[\u0600-\u06FF]/.test(text);
}

function extractSlots(text: string, current: ConciergeState): ConciergeState {
  const next = { ...current };
  const lower = text.toLowerCase();

  for (const d of DESTINATIONS) {
    const countryMatch = lower.includes(d.country.toLowerCase());
    const cityMatch = d.cities
      .toLowerCase()
      .split(/&|,/)
      .some((c) => lower.includes(c.trim()));
    if (countryMatch || cityMatch) {
      next.destination = `${d.country} (${d.cities})`;
      break;
    }
  }

  const travMatch = text.match(/(\d+)\s*(people|persons|pax|adults|travelers|log|logon|banday|members|family)/i);
  if (travMatch) {
    next.travelers = Math.min(50, Math.max(1, parseInt(travMatch[1], 10)));
  } else if (/\bcouple\b|\bhoneymoon\b/i.test(lower) && !next.travelers) {
    next.travelers = 2;
  }

  const phoneMatch = text.match(/(\+?92[\s-]?\d{3}[\s-]?\d{7}|03\d{2}[\s-]?\d{7}|\+?\d{10,13})/);
  if (phoneMatch) {
    next.phone = phoneMatch[1].trim();
  }

  const budgetMatch = text.match(/((?:pkr|rs\.?)\s*[\d,]+(?:\s*(?:k|lac|lakh|million))?|[\d.]+\s*(?:lac|lakh|k))/i);
  if (budgetMatch) {
    next.budgetPkr = budgetMatch[1].toUpperCase();
  }

  const monthMatch = text.match(
    /\b(jan|january|feb|february|mar|march|apr|april|may|jun|june|jul|july|aug|august|sep|september|oct|october|nov|november|dec|december|next month|eid|winter|summer)\b(?:\s+\d{4})?/i
  );
  if (monthMatch) {
    next.travelDates = monthMatch[0];
  }

  if (/\b(no visa|already have visa|visa hai|visa nahi)\b/i.test(lower)) {
    next.visaNeeded = false;
  } else if (/\b(visa|e-visa|sticker)\b/i.test(lower)) {
    next.visaNeeded = true;
  }

  const nameMatch = text.match(/(?:my name is|i am|i'm|name is|naam|name:)\s+([A-Za-z][A-Za-z\s]{1,28})/i);
  if (nameMatch) {
    next.customerName = nameMatch[1].replace(/\s+(and|or|my|number|phone|03\d+).*$/i, '').trim();
  } else if (next.phone && !next.customerName) {
    const beforePhone = text.split(next.phone)[0].replace(/[,:-]+/g, ' ').trim();
    if (beforePhone.length >= 2 && beforePhone.length <= 28 && /^[A-Za-z\s]+$/.test(beforePhone)) {
      next.customerName = beforePhone;
    }
  }

  return next;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const message: string = (body?.message || '').trim();
    const state: ConciergeState = body?.state || {};
    const history: ChatMessage[] = Array.isArray(body?.history) ? body.history : [];
    const source: 'Web AI Concierge' | 'WhatsApp AI' =
      body?.channel === 'whatsapp' ? 'WhatsApp AI' : 'Web AI Concierge';

    if (!message) {
      return NextResponse.json({ error: 'Message is required.' }, { status: 400 });
    }

    const isUrdu = detectRomanUrduOrUrdu(message);
    const updatedState = extractSlots(message, state);

    const matchedPkg = DESTINATIONS.find(
      (d) =>
        updatedState.destination &&
        updatedState.destination.toLowerCase().includes(d.country.toLowerCase())
    );

    let reply = '';
    let createdInquiry = null;

    if (updatedState.destination && updatedState.phone && !updatedState.submittedRef) {
      const fullTranscript: ChatMessage[] = [
        ...history,
        {
          role: 'user',
          content: message,
          timestamp: new Date().toLocaleTimeString('en-PK', { hour: '2-digit', minute: '2-digit' }),
        },
      ];

      createdInquiry = createInquiry({
        customerName: updatedState.customerName || 'WhatsApp/Web Traveler',
        phone: updatedState.phone,
        source,
        destination: updatedState.destination,
        travelers: updatedState.travelers || 2,
        travelDates: updatedState.travelDates || 'Flexible / Upcoming',
        budgetPkr:
          updatedState.budgetPkr ||
          (matchedPkg
            ? `~PKR ${(matchedPkg.samplePricePkr * (updatedState.travelers || 2)).toLocaleString()}`
            : 'To Be Quoted'),
        visaNeeded: updatedState.visaNeeded ?? true,
        priority: 'Hot',
        notes: `Auto-qualified via ${source}. Ready for Rawalpindi travel consultant follow-up.`,
        chatTranscript: fullTranscript,
      });

      updatedState.submittedRef = createdInquiry.refCode;

      reply = isUrdu
        ? `Shukriya ${createdInquiry.customerName}! Aapki inquiry **${createdInquiry.refCode}** ke sath save ho gayi hai.\n\n**Summary:**\n• Destination: ${createdInquiry.destination}\n• Travelers: ${createdInquiry.travelers}\n• Travel Dates: ${createdInquiry.travelDates}\n• Visa Assistance: ${createdInquiry.visaNeeded ? 'Included' : 'Not Required'}\n\nHamari Rawalpindi (Umair Plaza, 6th Road) team aapko jald WhatsApp par final quote aur visa checklist bhej degi. *(Live Demo: Yeh inquiry abhi Staff Dashboard mein bhi aa gayi hai!)*`
        : `Thank you ${createdInquiry.customerName}! Your inquiry has been logged with Reference **${createdInquiry.refCode}**.\n\n**Trip Summary:**\n• Destination: ${createdInquiry.destination}\n• Travelers: ${createdInquiry.travelers}\n• Travel Dates: ${createdInquiry.travelDates}\n• Visa Support: ${createdInquiry.visaNeeded ? 'Included' : 'Not Needed'}\n\nOur Rawalpindi travel consultant will send your customized quote & visa checklist shortly. *(Live Demo: Check the Staff Dashboard—this lead just appeared live!)*`;
    } else if (!updatedState.destination) {
      reply = isUrdu
        ? 'Assalam-o-Alaikum! **KeepTravel International** (Rawalpindi) mein khush amdeed. Hum **Baku, Dubai, Turkey, Uzbekistan, Malaysia, Thailand, Georgia, aur Egypt** ke complete tour packages, flights aur visa assistance dete hain.\n\nAap kis country ya city ka tour plan kar rahe hain, aur kitne log travel karenge?'
        : 'Welcome to **KeepTravel International** (Licensed & IATA-Registered, Rawalpindi)! We offer curated tours, flights, 4★/5★ hotels, and visa assistance for **Azerbaijan (Baku), Dubai, Turkey, Uzbekistan, Malaysia, Thailand, Georgia & Egypt**.\n\nWhich destination are you planning to visit, and how many travelers?';
    } else if (!updatedState.travelers || !updatedState.travelDates) {
      const priceNote = matchedPkg
        ? `Hamara **${matchedPkg.title}** (${matchedPkg.duration}, ${matchedPkg.hotelTier}) sample price **PKR ${matchedPkg.samplePricePkr.toLocaleString()}/person** se start hota hai (${matchedPkg.visaType}).`
        : '';
      const priceNoteEn = matchedPkg
        ? `Our **${matchedPkg.title}** (${matchedPkg.duration}, ${matchedPkg.hotelTier}) starts around **PKR ${matchedPkg.samplePricePkr.toLocaleString()}/person** (${matchedPkg.visaType}).`
        : '';

      reply = isUrdu
        ? `Zabardast choice! ${priceNote}\n\nBehtar quote ke liye batayein:\n1. Kitne log travel karenge?\n2. Kis mahine / dates mein plan hai?\n3. Kya aapko **Visa Assistance** bhi chahiye?`
        : `Great choice! ${priceNoteEn}\n\nTo prepare an accurate quote, please share:\n1. How many travelers?\n2. Preferred travel month or dates?\n3. Do you also need **Visa Assistance**?`;
    } else {
      reply = isUrdu
        ? `Perfect! ${updatedState.destination} ke liye **${updatedState.travelers} travelers** (${updatedState.travelDates}) note kar liya hai.\n\nApna **Naam aur WhatsApp Number** (e.g. *Ali Raza, 0300-1234567*) share karein taake main aapka booking reference generate kar doon aur aapki lead hamare Staff Dashboard mein bhej doon.`
        : `Awesome! I've noted **${updatedState.destination}** for **${updatedState.travelers} travelers** (${updatedState.travelDates}).\n\nPlease share your **Full Name & WhatsApp Number** (e.g., *Bilal Ahmed, 0300-1234567*) so I can generate your reference ID and send this directly to our Rawalpindi travel desk.`;
    }

    return NextResponse.json({
      reply,
      state: updatedState,
      createdInquiry,
    });
  } catch {
    return NextResponse.json({ error: 'Chat processing failed.' }, { status: 500 });
  }
}
