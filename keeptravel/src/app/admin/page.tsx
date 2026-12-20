'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCopy,
  FileCheck2,
  Flame,
  MessageSquare,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import {
  DESTINATIONS,
  InquiryStage,
  TravelInquiry,
  VisaDocItem,
} from '@/data/keeptravel';

const STAGES: InquiryStage[] = [
  'New Inquiry',
  'Quote Sent',
  'Visa Processing',
  'Booked',
  'Completed',
];

const STAGE_BADGE: Record<InquiryStage, string> = {
  'New Inquiry': 'bg-[#E8F6FD] text-[#0088C7] border-[#B3DDF5]',
  'Quote Sent': 'bg-[#EEF2FF] text-[#3730A3] border-[#C7D2FE]',
  'Visa Processing': 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]',
  Booked: 'bg-[#DCFCE7] text-[#166534] border-[#BBF7D0]',
  Completed: 'bg-[#F1F5F9] text-[#334155] border-[#CBD5E1]',
};

export default function AdminDashboardPage() {
  const [inquiries, setInquiries] = useState<TravelInquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [stageFilter, setStageFilter] = useState<'All' | InquiryStage>('All');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<TravelInquiry | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);

  const [newCustomer, setNewCustomer] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newDest, setNewDest] = useState('Azerbaijan (Baku & Shahdag)');
  const [newTravelers, setNewTravelers] = useState(2);
  const [newDates, setNewDates] = useState('Next Month');
  const [newBudget, setNewBudget] = useState('PKR 370,000');
  const [newNotes, setNewNotes] = useState('');

  const fetchInquiries = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/inquiries', { cache: 'no-store' });
      const data = await res.json();
      if (Array.isArray(data.inquiries)) {
        setInquiries(data.inquiries);
        setSelected((prev) =>
          prev ? data.inquiries.find((i: TravelInquiry) => i.id === prev.id) || null : null
        );
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchInquiries();
  }, [fetchInquiries]);

  async function handleStageChange(id: string, stage: InquiryStage) {
    const res = await fetch(`/api/inquiries/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stage }),
    });
    if (res.ok) {
      const data = await res.json();
      setInquiries((prev) => prev.map((i) => (i.id === id ? data.inquiry : i)));
      if (selected?.id === id) setSelected(data.inquiry);
    }
  }

  async function handleToggleVisaDoc(inquiry: TravelInquiry, docId: string) {
    const updatedDocs: VisaDocItem[] = inquiry.visaDocs.map((d) =>
      d.id === docId ? { ...d, verified: !d.verified } : d
    );
    const res = await fetch(`/api/inquiries/${inquiry.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ visaDocs: updatedDocs }),
    });
    if (res.ok) {
      const data = await res.json();
      setInquiries((prev) => prev.map((i) => (i.id === inquiry.id ? data.inquiry : i)));
      setSelected(data.inquiry);
    }
  }

  async function handleDeleteInquiry(id: string) {
    const res = await fetch(`/api/inquiries/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setInquiries((prev) => prev.filter((i) => i.id !== id));
      if (selected?.id === id) setSelected(null);
    }
  }

  async function handleCreateWalkIn(e: React.FormEvent) {
    e.preventDefault();
    if (!newCustomer.trim()) return;
    const res = await fetch('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customerName: newCustomer.trim(),
        phone: newPhone.trim() || '+92 300 0000000',
        source: 'Office Walk-In',
        destination: newDest,
        travelers: newTravelers,
        travelDates: newDates,
        budgetPkr: newBudget,
        visaNeeded: true,
        priority: 'Hot',
        notes: newNotes.trim() || 'Walk-in inquiry at Umair Plaza, 6th Road Rawalpindi.',
      }),
    });
    if (res.ok) {
      setShowAddModal(false);
      setNewCustomer('');
      setNewPhone('');
      setNewNotes('');
      await fetchInquiries();
    }
  }

  function copyWhatsappFollowUp(inq: TravelInquiry) {
    const missing = inq.visaDocs.filter((d) => !d.verified).map((d) => d.label);
    const text =
      missing.length > 0
        ? `Assalam-o-Alaikum ${inq.customerName}! KeepTravel International (Rawalpindi) se baat kar rahe hain. Aapke ${inq.destination} tour (${inq.refCode}) ke liye yeh documents pending hain: ${missing.join(', ')}. Kindly WhatsApp kar dein taake process start karein.`
        : `Assalam-o-Alaikum ${inq.customerName}! KeepTravel International se update: Aapke ${inq.destination} tour (${inq.refCode}) ke tamam visa documents verify ho chuke hain!`;
    void navigator.clipboard.writeText(text);
    setCopiedMsg(true);
    setTimeout(() => setCopiedMsg(false), 2500);
  }

  const filtered = inquiries.filter((inq) => {
    const matchesStage = stageFilter === 'All' || inq.stage === stageFilter;
    const q = search.toLowerCase().trim();
    const matchesSearch =
      !q ||
      inq.customerName.toLowerCase().includes(q) ||
      inq.destination.toLowerCase().includes(q) ||
      inq.refCode.toLowerCase().includes(q) ||
      inq.phone.toLowerCase().includes(q);
    return matchesStage && matchesSearch;
  });

  const hotCount = inquiries.filter((i) => i.priority === 'Hot').length;
  const visaCount = inquiries.filter((i) => i.stage === 'Visa Processing').length;
  const bookedCount = inquiries.filter(
    (i) => i.stage === 'Booked' || i.stage === 'Completed'
  ).length;

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F8FC] text-[#0F234B]">
      <Navbar activePage="admin" />

      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F234B]">
              KeepTravel Staff CRM &amp; Visa OS
            </h1>
            <p className="text-sm text-[#0F234B]/70 mt-0.5">
              Centralized inquiries from 24/7 Web AI, WhatsApp AI &amp; Rawalpindi Walk-Ins
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void fetchInquiries()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white hover:bg-[#E8F6FD] border border-[#D4E4F4] text-xs sm:text-sm font-semibold text-[#0F234B] transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 text-[#00AEEF] ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#00AEEF] hover:bg-[#0097D1] text-white text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Walk-In Inquiry</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-4 border border-[#E2EBF5] shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold text-[#0F234B]/65">
              <span>Total Active Leads</span>
              <Users className="w-4 h-4 text-[#00AEEF]" />
            </div>
            <div className="text-2xl font-extrabold text-[#0F234B] mt-2">{inquiries.length}</div>
            <div className="text-[11px] text-[#0088C7] mt-1 font-medium">
              Synced live with AI Concierge
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-[#E2EBF5] shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold text-[#0F234B]/65">
              <span>Hot Leads</span>
              <Flame className="w-4 h-4 text-[#00AEEF]" />
            </div>
            <div className="text-2xl font-extrabold text-[#0F234B] mt-2">{hotCount}</div>
            <div className="text-[11px] text-[#0F234B]/60 mt-1">Ready for quote/follow-up</div>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-[#E2EBF5] shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold text-[#0F234B]/65">
              <span>Visas In Processing</span>
              <FileCheck2 className="w-4 h-4 text-[#00AEEF]" />
            </div>
            <div className="text-2xl font-extrabold text-[#0F234B] mt-2">{visaCount}</div>
            <div className="text-[11px] text-[#0F234B]/60 mt-1">Checklist tracking active</div>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-[#E2EBF5] shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold text-[#0F234B]/65">
              <span>Confirmed / Completed</span>
              <CheckCircle2 className="w-4 h-4 text-[#00AEEF]" />
            </div>
            <div className="text-2xl font-extrabold text-[#0F234B] mt-2">{bookedCount}</div>
            <div className="text-[11px] text-[#0F234B]/60 mt-1">Tickets &amp; hotels issued</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E2EBF5] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-xs">
          <div className="flex flex-wrap gap-1.5">
            {(['All', ...STAGES] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStageFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  stageFilter === st
                    ? 'bg-[#0F234B] text-white'
                    : 'bg-[#F4F8FC] text-[#0F234B]/75 hover:bg-[#E8F6FD]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#0F234B]/45 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ref, name, country..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#F4F8FC] border border-[#D4E4F4] text-xs sm:text-sm focus:outline-none focus:border-[#00AEEF]"
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E2EBF5] shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F4F8FC] border-b border-[#E2EBF5] text-[11px] font-bold uppercase tracking-wider text-[#0F234B]/65">
                  <th className="py-3.5 px-4">Ref &amp; Customer</th>
                  <th className="py-3.5 px-4">Destination &amp; Pax</th>
                  <th className="py-3.5 px-4">Source</th>
                  <th className="py-3.5 px-4">Visa Docs</th>
                  <th className="py-3.5 px-4">Pipeline Stage</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2EBF5] text-sm">
                {filtered.map((inq) => {
                  const verifiedDocs = inq.visaDocs.filter((d) => d.verified).length;
                  return (
                    <tr key={inq.id} className="hover:bg-[#F8FBFF] transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="text-[11px] font-mono font-bold text-[#0088C7]">
                          {inq.refCode}
                        </div>
                        <div className="font-bold text-[#0F234B]">{inq.customerName}</div>
                        <div className="text-xs text-[#0F234B]/65">{inq.phone}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-[#0F234B]">{inq.destination}</div>
                        <div className="text-xs text-[#0F234B]/65">
                          {inq.travelers} Travelers • {inq.travelDates}
                        </div>
                        <div className="text-xs font-semibold text-[#0088C7] mt-0.5">
                          {inq.budgetPkr}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-[#F4F8FC] text-[#0F234B] border border-[#D7E6F5]">
                          {inq.source}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="text-xs font-bold text-[#0F234B]">
                          {verifiedDocs}/{inq.visaDocs.length} Verified
                        </div>
                        <div className="w-24 h-1.5 bg-[#E2EBF5] rounded-full mt-1.5 overflow-hidden">
                          <div
                            className="h-full bg-[#00AEEF] rounded-full"
                            style={{
                              width: `${(verifiedDocs / Math.max(1, inq.visaDocs.length)) * 100}%`,
                            }}
                          />
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <select
                          aria-label={`Stage for ${inq.customerName}`}
                          value={inq.stage}
                          onChange={(e) =>
                            void handleStageChange(inq.id, e.target.value as InquiryStage)
                          }
                          className={`text-xs font-bold px-2.5 py-1.5 rounded-lg border cursor-pointer focus:outline-none ${
                            STAGE_BADGE[inq.stage]
                          }`}
                        >
                          {STAGES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-3.5 px-4 text-right space-x-2 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => setSelected(inq)}
                          className="px-3 py-1.5 rounded-lg bg-[#0F234B] hover:bg-[#00AEEF] text-white text-xs font-semibold transition-colors cursor-pointer"
                        >
                          Open Dossier
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDeleteInquiry(inq.id)}
                          title="Delete inquiry"
                          className="p-1.5 rounded-lg text-[#0F234B]/45 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-10 text-center text-sm text-[#0F234B]/60">
                      No inquiries match your filter. Try clearing the search or chat with the AI
                      Concierge on the home page!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {selected && (
        <div className="fixed inset-0 z-50 bg-[#0F234B]/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#D4E4F4] shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden">
            <div className="bg-[#0F234B] text-white px-6 py-4 flex items-center justify-between">
              <div>
                <div className="text-xs font-mono text-[#00AEEF] font-bold">
                  {selected.refCode} • {selected.source}
                </div>
                <h2 className="text-lg font-extrabold">
                  {selected.customerName} — {selected.destination}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="bg-[#F4F8FC] rounded-xl p-4 border border-[#E2EBF5] space-y-1 text-xs">
                  <div>
                    <strong>Phone:</strong> {selected.phone}
                  </div>
                  <div>
                    <strong>Travelers:</strong> {selected.travelers} •{' '}
                    <strong>Dates:</strong> {selected.travelDates}
                  </div>
                  <div>
                    <strong>Budget:</strong> {selected.budgetPkr}
                  </div>
                  <div>
                    <strong>Notes:</strong> {selected.notes}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-extrabold text-[#0F234B] mb-2 flex items-center gap-1.5">
                    <FileCheck2 className="w-4 h-4 text-[#00AEEF]" />
                    Visa Document Checklist (Click to Verify)
                  </h3>
                  <div className="space-y-2">
                    {selected.visaDocs.map((doc) => (
                      <button
                        key={doc.id}
                        type="button"
                        onClick={() => void handleToggleVisaDoc(selected, doc.id)}
                        className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-left text-xs font-semibold transition-colors cursor-pointer ${
                          doc.verified
                            ? 'bg-[#E8F6FD] border-[#00AEEF] text-[#0F234B]'
                            : 'bg-white border-[#E2EBF5] text-[#0F234B]/70 hover:border-[#B3DDF5]'
                        }`}
                      >
                        <span>{doc.label}</span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            doc.verified
                              ? 'bg-[#00AEEF] text-white'
                              : 'bg-[#F1F5F9] text-[#64748B]'
                          }`}
                        >
                          {doc.verified ? 'Verified' : 'Pending'}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => copyWhatsappFollowUp(selected)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#00AEEF] hover:bg-[#0097D1] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  <ClipboardCopy className="w-4 h-4" />
                  <span>
                    {copiedMsg
                      ? 'Copied Roman Urdu WhatsApp Follow-Up!'
                      : 'Copy WhatsApp Follow-Up Message'}
                  </span>
                </button>
              </div>

              <div className="flex flex-col bg-[#F4F8FC] rounded-xl border border-[#E2EBF5] p-4 max-h-[420px]">
                <h3 className="text-sm font-extrabold text-[#0F234B] mb-3 flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4 text-[#00AEEF]" />
                  AI Conversation Transcript
                </h3>
                <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
                  {selected.chatTranscript.length > 0 ? (
                    selected.chatTranscript.map((m, i) => (
                      <div
                        key={i}
                        className={`p-2.5 rounded-xl text-xs leading-relaxed ${
                          m.role === 'user'
                            ? 'bg-[#0F234B] text-white ml-6'
                            : 'bg-white text-[#0F234B] border border-[#D7E6F5] mr-6'
                        }`}
                      >
                        <div className="text-[10px] opacity-65 mb-0.5 font-semibold">
                          {m.role === 'user' ? selected.customerName : 'KeepTravel AI'} •{' '}
                          {m.timestamp}
                        </div>
                        {m.content}
                      </div>
                    ))
                  ) : (
                    <div className="text-xs text-[#0F234B]/55 italic">
                      Walk-in / phone inquiry logged directly by staff.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-[#0F234B]/50 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={(e) => void handleCreateWalkIn(e)}
            className="bg-white rounded-2xl border border-[#D4E4F4] shadow-2xl max-w-md w-full p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-[#0F234B]">Log Office / Phone Inquiry</h2>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded-lg hover:bg-[#F4F8FC] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div>
                <label className="block text-xs font-bold mb-1">Customer Name *</label>
                <input
                  required
                  value={newCustomer}
                  onChange={(e) => setNewCustomer(e.target.value)}
                  placeholder="e.g. Tariq Mahmood"
                  className="w-full px-3 py-2 rounded-xl bg-[#F4F8FC] border border-[#D4E4F4]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">WhatsApp / Phone</label>
                <input
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  placeholder="+92 300 1234567"
                  className="w-full px-3 py-2 rounded-xl bg-[#F4F8FC] border border-[#D4E4F4]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Destination</label>
                <select
                  value={newDest}
                  onChange={(e) => setNewDest(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#F4F8FC] border border-[#D4E4F4]"
                >
                  {DESTINATIONS.map((d) => (
                    <option key={d.id} value={`${d.country} (${d.cities})`}>
                      {d.country} — {d.cities}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">Travelers</label>
                  <input
                    type="number"
                    min={1}
                    value={newTravelers}
                    onChange={(e) => setNewTravelers(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-[#F4F8FC] border border-[#D4E4F4]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Target Dates</label>
                  <input
                    value={newDates}
                    onChange={(e) => setNewDates(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#F4F8FC] border border-[#D4E4F4]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Estimated Budget</label>
                <input
                  value={newBudget}
                  onChange={(e) => setNewBudget(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#F4F8FC] border border-[#D4E4F4]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Notes</label>
                <input
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  placeholder="Optional details..."
                  className="w-full px-3 py-2 rounded-xl bg-[#F4F8FC] border border-[#D4E4F4]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#0F234B] hover:bg-[#00AEEF] text-white font-bold text-sm transition-colors cursor-pointer"
            >
              Save Inquiry to CRM
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
