"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CheckCircle2, Mail, Send } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PRIMARY_EMAIL = "aarogyanixmedtechsolutions@gmail.com";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [hospital, setHospital] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [equipment, setEquipment] = useState("");
  const [details, setDetails] = useState("");
  const [mailtoHref, setMailtoHref] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Procurement Inquiry: ${equipment || "Medical Equipment"} — ${hospital}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\n` +
        `Hospital / Institution: ${hospital}\n` +
        `Phone / WhatsApp: ${phone}\n` +
        `Email: ${email || "N/A"}\n` +
        `Equipment Interest: ${equipment || "General"}\n` +
        `Project Details:\n${details || "N/A"}`
    );
    const href = `mailto:${PRIMARY_EMAIL}?subject=${subject}&body=${body}`;
    setMailtoHref(href);
    setSubmitted(true);
    window.location.href = href;
  };

  return (
    <div className="bg-[#03061A] clinical-grid-bg py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Hospital Procurement"
          title="Request a Quote or Clinical Demo"
          subtitle="Connect with our biomedical engineering and sales desk for turnkey ICU, OT, NICU, or Monitoring requirements."
          theme="dark"
        />

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-[#070D2E]/90 p-8">
              {submitted ? (
                <div className="py-12 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
                  <h2 className="mt-4 font-display text-2xl font-bold text-white">
                    Inquiry Ready to Send
                  </h2>
                  <p className="mt-2 text-sm text-slate-300">
                    Addressed directly to{" "}
                    <span className="font-mono text-[#FF6600]">{PRIMARY_EMAIL}</span>.
                    Our hospital procurement team will respond with datasheets and pricing.
                  </p>
                  {mailtoHref && (
                    <a
                      href={mailtoHref}
                      className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#FF6600] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#E65C00]"
                    >
                      <Mail className="h-4 w-4" />
                      Open Email Client
                    </a>
                  )}
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-300">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Dr. / Purchase Officer"
                        className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#FF6600] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-300">
                        Hospital / Institution *
                      </label>
                      <input
                        type="text"
                        required
                        value={hospital}
                        onChange={(e) => setHospital(e.target.value)}
                        placeholder="Hospital Name"
                        className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#FF6600] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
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
                        className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#FF6600] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-300">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="procurement@hospital.org"
                        className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#FF6600] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-300">
                      Department / Equipment Interest
                    </label>
                    <input
                      type="text"
                      value={equipment}
                      onChange={(e) => setEquipment(e.target.value)}
                      placeholder="e.g., V8 ICU Ventilator, AX-900, BQ80, K18 Pro"
                      className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#FF6600] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-300">
                      Project Details / Quantity
                    </label>
                    <textarea
                      rows={4}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Share bed count, timeline, or demo preferences..."
                      className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#FF6600] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#FF6600] px-6 py-3 text-sm font-semibold text-white hover:bg-[#E65C00] cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    Send Procurement Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl border border-white/10 bg-[#070D2E]/90 p-7">
              <h2 className="font-display text-xl font-bold text-white">
                Direct Channels
              </h2>
              <div className="mt-5 space-y-4 text-sm text-slate-300">
                <div className="flex items-center gap-3">
                  <Image src="/email.svg" alt="Email" width={20} height={20} />
                  <a
                    href={`mailto:${PRIMARY_EMAIL}`}
                    className="break-all font-medium text-[#FF6600] hover:underline"
                  >
                    {PRIMARY_EMAIL}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Image src="/whatsapp.svg" alt="WhatsApp" width={20} height={20} />
                  <a
                    href="https://wa.me/919978385284"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-white hover:text-[#FF6600]"
                  >
                    WhatsApp: +91 99783 85284
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Image src="/linkedin.svg" alt="LinkedIn" width={20} height={20} />
                  <a
                    href="https://www.linkedin.com/company/aarogyanix/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-white hover:text-[#FF6600]"
                  >
                    LinkedIn: AarogyaNIX MedTech Solutions
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Image src="/mobile.svg" alt="Phone" width={20} height={20} />
                  <a
                    href="tel:+919978385284"
                    className="hover:text-[#FF6600]"
                  >
                    +91 99783 85284 (Sales &amp; Service)
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Image src="/location.svg" alt="Location" width={20} height={20} />
                  <span>Pan-India Turnkey Medical Supply</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
