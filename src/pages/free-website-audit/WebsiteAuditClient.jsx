"use client";

import { useState } from "react";

const WHATSAPP_NUMBER = "918824744976";

const AUDIT_POINTS = [
  { title: "Google SEO & Ranking Check", desc: "Meta tags, broken links, indexing aur keyword gaps ki complete report." },
  { title: "Speed & Core Web Vitals", desc: "Mobile aur Desktop loading speed optimization check." },
  { title: "UI/UX & Conversion Analysis", desc: "Design issues jo aapke visitors ko leads me badalne se rok rahe hain." },
  { title: "Security & SSL Inspection", desc: "Malware risk, HTTPS setup aur basic vulnerability check." },
];

export default function WebsiteAuditClient() {
  const [form, setForm] = useState({ url: "", name: "", email: "", phone: "", goal: "More Leads & Sales" });
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = `*Free Website Audit Request - SenaKri X*

*Customer Details:*
• Name: ${form.name}
• Phone: ${form.phone}
• Email: ${form.email}

*Website Details:*
• Website URL: ${form.url}
• Main Goal: ${form.goal}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    setWhatsappUrl(url);
    setSubmitted(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="bg-black text-white pt-24 pb-14 sm:pt-28 sm:pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#00BFFF]/10 border border-[#00BFFF]/40 text-[#00BFFF] text-xs sm:text-sm font-semibold">
              100% Free Expert Report
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-white">
              Apni Website Ka <span className="text-[#00BFFF]">Free Audit</span> Karwayein
            </h1>
            <p className="text-neutral-400 text-base sm:text-lg leading-relaxed">
              Kya aapki website par traffic aata hai par leads nahi aate? Bas apna URL dalein—SenaKri X ke experts aapko 24 ghante me ek detailed SEO, Speed aur UI audit report bhejenge.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {AUDIT_POINTS.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 hover:border-[#00BFFF]/50 transition"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[#00BFFF] font-extrabold">✓</span>
                    <h3 className="font-bold text-sm sm:text-base text-white">{item.title}</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 bg-neutral-950 border border-[#00BFFF]/40 rounded-2xl p-6 sm:p-8 shadow-xl shadow-[#00BFFF]/10">
            {submitted ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#00BFFF]/15 text-[#00BFFF] flex items-center justify-center text-2xl font-bold">
                  ✓
                </div>
                <h2 className="text-2xl font-bold text-white">Audit Request Ready!</h2>
                <p className="text-neutral-400 text-sm">
                  Thank you <strong className="text-white">{form.name}</strong>! Humne{" "}
                  <span className="text-[#00BFFF] font-semibold break-all">{form.url}</span> ke liye WhatsApp enquiry open kar di hai.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block w-full py-3 px-5 rounded-xl bg-[#00BFFF] hover:bg-[#00a6dd] text-slate-950 font-bold text-sm transition"
                >
                  Open WhatsApp & Send Audit Request
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="w-full py-2.5 px-5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-300 text-xs sm:text-sm font-semibold cursor-pointer transition"
                >
                  Ek Aur Website Check Karein
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-1">Request Your Free Audit</h2>
                <p className="text-xs sm:text-sm text-neutral-400 mb-3">
                  Details bharein aur direct WhatsApp par audit report book karein.
                </p>

                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-1.5">Website URL *</label>
                  <input
                    type="url"
                    required
                    placeholder="https://yourwebsite.com"
                    value={form.url}
                    onChange={(e) => setForm({ ...form, url: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#00BFFF] text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Rahul Sharma"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#00BFFF] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-1.5">Phone / WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#00BFFF] text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-1.5">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#00BFFF] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-1.5">Main Goal</label>
                  <select
                    value={form.goal}
                    onChange={(e) => setForm({ ...form, goal: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white focus:outline-none focus:border-[#00BFFF] text-sm"
                  >
                    <option>More Leads & Sales</option>
                    <option>Google Ranking (SEO) Badhana</option>
                    <option>Website Speed Fast Karna</option>
                    <option>Complete Redesign</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-[#00BFFF] hover:bg-[#00a6dd] text-slate-950 font-bold transition shadow-lg shadow-[#00BFFF]/20 cursor-pointer"
                >
                  Run Free Audit via WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}