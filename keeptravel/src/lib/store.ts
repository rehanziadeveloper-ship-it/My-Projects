import fs from 'fs';
import path from 'path';
import {
  DEFAULT_VISA_DOCS,
  InquiryStage,
  LeadPriority,
  TravelInquiry,
  VisaDocItem,
} from '@/data/keeptravel';

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'keeptravel-db.json');

const SEED_INQUIRIES: TravelInquiry[] = [
  {
    id: 'inq-1001',
    refCode: 'KTI-2026-1041',
    customerName: 'Usman Tariq',
    phone: '+92 301 5548920',
    source: 'WhatsApp AI',
    destination: 'Azerbaijan (Baku)',
    travelers: 4,
    travelDates: '15 Jan – 20 Jan 2027',
    budgetPkr: 'PKR 750,000',
    visaNeeded: true,
    stage: 'Visa Processing',
    priority: 'Hot',
    notes: 'Family of 4 from Bahria Town Rawalpindi. E-visa documents submitted.',
    visaDocs: [
      { id: 'passport', label: 'Valid Passport (6+ Months Validity)', verified: true },
      { id: 'cnic', label: 'CNIC Copy (Front & Back)', verified: true },
      { id: 'photo', label: '2x Passport Size Photos (White BG)', verified: true },
      { id: 'bank', label: '6-Month Bank Statement & Maintenance Letter', verified: true },
      { id: 'employment', label: 'Azerbaijan Employment / Business Proof & FRC', verified: false },
    ],
    chatTranscript: [
      {
        role: 'user',
        content: 'Salam, Baku ka 5 days family tour chahiye 4 logon ke liye Jan mein.',
        timestamp: '10:14 PM',
      },
      {
        role: 'assistant',
        content:
          'Walaikum Assalam Usman! KeepTravel International mein khush amdeed. Hamara 5-Day Baku Heritage & Caspian Escape (4-Star Hotel + E-Visa + Transfers) approx PKR 185,000 per person se start hota hai. Kya aapki family ke passports 6+ months valid hain?',
        timestamp: '10:14 PM',
      },
      {
        role: 'user',
        content: 'Ji sab ke passports valid hain. Total 7.5 lac budget hai.',
        timestamp: '10:16 PM',
      },
      {
        role: 'assistant',
        content:
          'Perfect! Aapka inquiry reference KTI-2026-1041 register ho gaya hai. Hamari Rawalpindi visa team ne aapko WhatsApp par checklist bhej di hai.',
        timestamp: '10:16 PM',
      },
    ],
    createdAt: '2026-12-19T17:14:00.000Z',
    updatedAt: '2026-12-20T09:30:00.000Z',
  },
  {
    id: 'inq-1002',
    refCode: 'KTI-2026-1042',
    customerName: 'Ayesha & Bilal Siddiqui',
    phone: '+92 333 9123401',
    source: 'Web AI Concierge',
    destination: 'Turkey (Istanbul & Cappadocia)',
    travelers: 2,
    travelDates: '05 Feb – 12 Feb 2027',
    budgetPkr: 'PKR 780,000',
    visaNeeded: true,
    stage: 'Quote Sent',
    priority: 'Hot',
    notes: 'Honeymoon couple requesting 5-star Cappadocia cave hotel & balloon ride.',
    visaDocs: [
      { id: 'passport', label: 'Valid Passport (6+ Months Validity)', verified: true },
      { id: 'cnic', label: 'CNIC Copy (Front & Back)', verified: true },
      { id: 'photo', label: '2x Passport Size Photos (White BG)', verified: false },
      { id: 'bank', label: '6-Month Bank Statement & Maintenance Letter', verified: false },
      { id: 'employment', label: 'Turkey Employment / Business Proof & FRC', verified: false },
    ],
    chatTranscript: [
      {
        role: 'user',
        content: 'Hi, we want a 7-day Turkey honeymoon package with Cappadocia cave hotel.',
        timestamp: '11:42 PM',
      },
      {
        role: 'assistant',
        content:
          'Hello Ayesha & Bilal! Our 7-Day Istanbul & Cappadocia Grand Tour starts from PKR 365,000/person with domestic flights & visa file assistance. Your inquiry KTI-2026-1042 has been logged for our Rawalpindi senior consultant.',
        timestamp: '11:42 PM',
      },
    ],
    createdAt: '2026-12-19T18:42:00.000Z',
    updatedAt: '2026-12-20T11:00:00.000Z',
  },
  {
    id: 'inq-1003',
    refCode: 'KTI-2026-1043',
    customerName: 'Hamza Raza',
    phone: '+92 321 4458190',
    source: 'Office Walk-In',
    destination: 'UAE (Dubai)',
    travelers: 3,
    travelDates: '28 Dec – 02 Jan 2027',
    budgetPkr: 'PKR 645,000',
    visaNeeded: true,
    stage: 'Booked',
    priority: 'Hot',
    notes: 'Visited Umair Plaza 6th Road office. Flights + 30-day UAE visas issued.',
    visaDocs: DEFAULT_VISA_DOCS('UAE').map((d) => ({ ...d, verified: true })),
    chatTranscript: [
      {
        role: 'assistant',
        content:
          'Walk-in booking recorded at Umair Plaza, 6th Road Rawalpindi. 3x UAE Tourist Visas & Emirates return tickets confirmed.',
        timestamp: '03:20 PM',
      },
    ],
    createdAt: '2026-12-18T10:20:00.000Z',
    updatedAt: '2026-12-20T10:15:00.000Z',
  },
  {
    id: 'inq-1004',
    refCode: 'KTI-2026-1044',
    customerName: 'Dr. Kamran Malik',
    phone: '+92 345 8890123',
    source: 'WhatsApp AI',
    destination: 'Uzbekistan (Tashkent & Samarkand)',
    travelers: 6,
    travelDates: '10 Mar – 16 Mar 2027',
    budgetPkr: 'PKR 1,470,000',
    visaNeeded: true,
    stage: 'New Inquiry',
    priority: 'Warm',
    notes: 'Group of 6 doctors from Islamabad. Needs bullet train & halal-friendly 4-star hotels.',
    visaDocs: DEFAULT_VISA_DOCS('Uzbekistan'),
    chatTranscript: [
      {
        role: 'user',
        content: 'Do you arrange customized Uzbekistan Silk Road tours for 6 adults?',
        timestamp: '08:50 PM',
      },
      {
        role: 'assistant',
        content:
          'Yes Dr. Kamran! KeepTravel arranges customized 6-Day Tashkent & Samarkand tours with Afrosiyob bullet train & e-visa. Reference KTI-2026-1044 created.',
        timestamp: '08:50 PM',
      },
    ],
    createdAt: '2026-12-20T15:50:00.000Z',
    updatedAt: '2026-12-20T15:50:00.000Z',
  },
  {
    id: 'inq-1005',
    refCode: 'KTI-2026-1045',
    customerName: 'Sanaullah Khan',
    phone: '+92 312 7788990',
    source: 'Web AI Concierge',
    destination: 'Malaysia (Kuala Lumpur & Langkawi)',
    travelers: 2,
    travelDates: 'Completed Nov 2026',
    budgetPkr: 'PKR 520,000',
    visaNeeded: true,
    stage: 'Completed',
    priority: 'Standard',
    notes: 'Returned safely. Left 5-star review for bilingual guide & airport transfers.',
    visaDocs: DEFAULT_VISA_DOCS('Malaysia').map((d) => ({ ...d, verified: true })),
    chatTranscript: [
      {
        role: 'assistant',
        content: 'Trip completed successfully. Post-trip feedback: 5/5 rating.',
        timestamp: '02:00 PM',
      },
    ],
    createdAt: '2026-11-10T09:00:00.000Z',
    updatedAt: '2026-11-28T16:00:00.000Z',
  },
];

let memoryStore: TravelInquiry[] | null = null;

function ensureDb(): TravelInquiry[] {
  if (memoryStore) return memoryStore;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(SEED_INQUIRIES, null, 2), 'utf-8');
      memoryStore = [...SEED_INQUIRIES];
      return memoryStore;
    }
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as TravelInquiry[];
    memoryStore = parsed;
    return parsed;
  } catch {
    memoryStore = [...SEED_INQUIRIES];
    return memoryStore;
  }
}

function saveDb(items: TravelInquiry[]) {
  memoryStore = items;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(items, null, 2), 'utf-8');
  } catch {
    // Fallback to memoryStore
  }
}

export function listInquiries(): TravelInquiry[] {
  const items = ensureDb();
  return [...items].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function createInquiry(input: {
  customerName: string;
  phone: string;
  source?: TravelInquiry['source'];
  destination: string;
  travelers?: number;
  travelDates?: string;
  budgetPkr?: string;
  visaNeeded?: boolean;
  priority?: LeadPriority;
  notes?: string;
  chatTranscript?: TravelInquiry['chatTranscript'];
}): TravelInquiry {
  const items = ensureDb();
  const nextNum = 1046 + items.length;
  const now = new Date().toISOString();
  const newItem: TravelInquiry = {
    id: `inq-${Date.now()}`,
    refCode: `KTI-2026-${nextNum}`,
    customerName: input.customerName || 'Guest Traveler',
    phone: input.phone || 'Not Provided',
    source: input.source || 'Web AI Concierge',
    destination: input.destination || 'Custom International Tour',
    travelers: input.travelers && input.travelers > 0 ? input.travelers : 2,
    travelDates: input.travelDates || 'Flexible / Next Month',
    budgetPkr: input.budgetPkr || 'To Be Discussed',
    visaNeeded: input.visaNeeded ?? true,
    stage: 'New Inquiry',
    priority: input.priority || 'Hot',
    notes: input.notes || 'Captured automatically by KeepTravel 24/7 AI Concierge.',
    visaDocs: DEFAULT_VISA_DOCS(input.destination || 'International'),
    chatTranscript: input.chatTranscript || [],
    createdAt: now,
    updatedAt: now,
  };
  saveDb([newItem, ...items]);
  return newItem;
}

export function updateInquiry(
  id: string,
  patch: Partial<{
    stage: InquiryStage;
    priority: LeadPriority;
    notes: string;
    visaDocs: VisaDocItem[];
  }>
): TravelInquiry | null {
  const items = ensureDb();
  const idx = items.findIndex((item) => item.id === id);
  if (idx === -1) return null;
  const updated: TravelInquiry = {
    ...items[idx],
    ...patch,
    updatedAt: new Date().toISOString(),
  };
  const next = [...items];
  next[idx] = updated;
  saveDb(next);
  return updated;
}

export function deleteInquiry(id: string): boolean {
  const items = ensureDb();
  const filtered = items.filter((item) => item.id !== id);
  if (filtered.length === items.length) return false;
  saveDb(filtered);
  return true;
}
