"use client";

import React, { createContext, useContext, useState } from "react";
import { X, Send, CheckCircle2, Mail } from "lucide-react";

const PRIMARY_EMAIL = "aarogyanixmedtechsolutions@gmail.com";

interface QuoteContextValue {
  openQuote: (productName?: string) => void;
}

const QuoteContext = createContext<QuoteContextValue>({
  openQuote: () => {},
});

export function useQuoteDrawer() {
  return useContext(QuoteContext);
}

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [hospital, setHospital] = useState("");
  const [contactName, setContactName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [mailtoHref, setMailtoHref] = useState("");

  const openQuote = (productName?: string) => {
    setSelectedProduct(productName ?? "");
    setSubmitted(false);
    setIsOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Hospital Quote Request: ${selectedProduct || "Medical Equipment"} — ${hospital}`
    );
    const body = encodeURIComponent(
      `Equipment / Model: ${selectedProduct || "General Inquiry"}\n` +
        `Hospital / Clinic: ${hospital}\n` +
        `Contact Name: ${contactName}\n` +
        `Phone / WhatsApp: ${phone}\n` +
        `Email: ${email || "N/A"}\n` +
        `Notes:\n${notes || "N/A"}`
    );
    const href = `mailto:${PRIMARY_EMAIL}?subject=${subject}&body=${body}`;
    setMailtoHref(href);
    setSubmitted(true);
    window.location.href = href;
  };

  return (
    <QuoteContext.Provider value={{ openQuote }}>
      {children}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Request Hospital Quote"
        >
          <div className="relative flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#03061A] p-6 text-white shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#FF6600]">
                  Hospital Procurement RFQ
                </p>
                <h3 className="font-display text-2xl font-bold">Request a Quote</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg border border-white/10 p-2 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
                aria-label="Close quote drawer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {submitted ? (
              <div className="my-auto py-12 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
                <h4 className="mt-4 font-display text-2xl font-bold">
                  Quote Ready to Send
                </h4>
                <p className="mt-2 text-sm text-slate-300">
                  Your quote request for{" "}
                  <span className="font-semibold text-white">
                    {selectedProduct || "your selected equipment"}
                  </span>{" "}
                  is addressed to{" "}
                  <span className="font-mono text-xs text-[#FF6600]">
                    {PRIMARY_EMAIL}
                  </span>
                  .
                </p>
                <div className="mt-6 flex flex-col gap-3">
                  {mailtoHref && (
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF6600] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#E65C00]"
                    >
                      <Mail className="h-4 w-4" />
                      Open Email Client
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5 cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 flex flex-1 flex-col gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Equipment / Model
                  </label>
                  <input
                    type="text"
                    value={selectedProduct}
                    onChange={(e) => setSelectedProduct(e.target.value)}
                    placeholder="e.g., V8 ICU Ventilator, AX-900, BQ80"
                    className="w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#FF6600] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Hospital / Clinic Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={hospital}
                    onChange={(e) => setHospital(e.target.value)}
                    placeholder="City Multi-Specialty Hospital"
                    className="w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#FF6600] focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-300">
                      Contact Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Dr. / Biomedical Lead"
                      className="w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#FF6600] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-300">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#FF6600] focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Official Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="procurement@hospital.org"
                    className="w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#FF6600] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Department / Quantity Notes
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g., 10-bed ICU setup, turnkey OT quote, demo request..."
                    className="w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#FF6600] focus:outline-none"
                  />
                </div>

                <p className="text-[11px] text-slate-400">
                  Dispatched directly to{" "}
                  <span className="font-mono text-[#FF6600]">{PRIMARY_EMAIL}</span>
                </p>

                <button
                  type="submit"
                  className="mt-auto inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF6600] px-5 py-3 text-sm font-semibold text-white hover:bg-[#E65C00] cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  Send Quote Request
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </QuoteContext.Provider>
  );
}
