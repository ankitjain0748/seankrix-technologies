"use client";

import { useState } from "react";

const WHATSAPP_NUMBER = "918824744976";

const COMPARISON = [
  { old: "Slow loading (5-8 sec) & high bounce rate", modern: "Lightning fast (<1.5 sec) Next.js performance" },
  { old: "Mobile par layout toot jata hai", modern: "100% responsive har screen (mobile/tablet/4K)" },
  { old: "Purana 2016 jaisa look, kam customer trust", modern: "Premium modern UI jo brand value aur conversions badhaye" },
  { old: "Google me rank nahi hoti", modern: "Technical SEO + Schema markup ke saath top ranking ready" },
];

export default function RedesignClient() {
  const [form, setForm] = useState({
    currentUrl: "",
    name: "",
    phone: "",
    email: "",
    issue: "Purana Design & Low Leads",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = `*Website Redesign Enquiry - SenaKri X*

*Customer Details:*
• Name: ${form.name}
• Phone: ${form.phone}
• Email: ${form.email}

*Existing Website Details:*
• Current Website URL: ${form.currentUrl}
• Main Issue: ${form.issue}
• Extra Notes: ${form.notes || "N/A"}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    setWhatsappUrl(url);
    setSubmitted(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="bg-black text-white pt-24 pb-14 sm:pt-28 sm:pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#00BFFF]/10 border border-[#00BFFF]/40 text-[#00BFFF] text-xs sm:text-sm font-semibold mb-4">
            Upgrade Without Losing SEO
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
            Apni Purani Website Ko <span className="text-[#00BFFF]">Modern Level</span> Par Upgrade Karein
          </h1>
          <p className="mt-4 text-neutral-400 text-sm sm:text-lg">
            Agar aapki existing website slow hai, mobile par acchi nahi dikhti ya customers convert nahi ho rahe—toh SenaKri X use ek high-converting digital asset me badal dega.
          </p>
        </div>

        <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-5 sm:p-8 mb-12">
          <h2 className="text-xl sm:text-2xl font-bold text-center text-white mb-6">
            Redesign Se Kya Badlega? (Before vs After)
          </h2>

          <div className="hidden md:grid grid-cols-2 gap-6 px-4 pb-2 text-xs font-bold uppercase tracking-wider text-neutral-500">
            <span>Purani Website (Before)</span>
            <span className="text-[#00BFFF]">SenaKri X Redesign (After)</span>
          </div>

          <div className="space-y-4">
            {COMPARISON.map((row, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6 items-center bg-black p-4 sm:p-5 rounded-xl border border-neutral-800 hover:border-[#00BFFF]/50 transition"
              >
                <div className="flex items-start gap-3 text-rose-400 text-sm">
                  <span className="font-bold mt-0.5">✕</span>
                  <span>{row.old}</span>
                </div>
                <div className="flex items-start gap-3 text-neutral-200 text-sm font-semibold">
                  <span className="text-[#00BFFF] font-extrabold mt-0.5">✓</span>
                  <span>{row.modern}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-3xl mx-auto bg-neutral-950 border border-[#00BFFF]/40 rounded-2xl p-6 sm:p-10 shadow-xl shadow-[#00BFFF]/10">
          {submitted ? (
            <div className="text-center py-6 space-y-4 max-w-md mx-auto">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#00BFFF]/15 text-[#00BFFF] flex items-center justify-center text-2xl font-bold">
                ✓
              </div>
              <h3 className="text-2xl font-bold text-white">Redesign Proposal Request Ready!</h3>
              <p className="text-sm text-neutral-400">
                Thank you <strong className="text-white">{form.name}</strong>! Humne aapki website{" "}
                <span className="text-[#00BFFF] font-semibold break-all">{form.currentUrl}</span> ke liye WhatsApp enquiry open kar di hai.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-full py-3.5 px-6 rounded-xl bg-[#00BFFF] hover:bg-[#00a6dd] text-slate-950 font-bold text-sm transition"
              >
                Open WhatsApp & Send Redesign Enquiry
              </a>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="w-full py-2.5 px-5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-300 text-xs sm:text-sm font-semibold cursor-pointer transition"
              >
                Check Another Website
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="text-center mb-4">
                <h2 className="text-2xl font-bold text-white">Get a Free Redesign Mockup & Quote</h2>
                <p className="text-xs sm:text-sm text-neutral-400 mt-1">
                  Bina purani Google ranking khoye apni website modern banayein.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="url"
                  required
                  placeholder="Current Website URL (https://...) *"
                  value={form.currentUrl}
                  onChange={(e) => setForm({ ...form, currentUrl: e.target.value })}
                  className="sm:col-span-2 px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder:text-neutral-500 text-sm focus:outline-none focus:border-[#00BFFF]"
                />
                <input
                  type="text"
                  required
                  placeholder="Your Name *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder:text-neutral-500 text-sm focus:outline-none focus:border-[#00BFFF]"
                />
                <input
                  type="tel"
                  required
                  placeholder="WhatsApp / Mobile Number *"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder:text-neutral-500 text-sm focus:outline-none focus:border-[#00BFFF]"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address *"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="sm:col-span-2 px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder:text-neutral-500 text-sm focus:outline-none focus:border-[#00BFFF]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-300 mb-1.5">
                  Sabse Badi Problem Kya Hai?
                </label>
                <select
                  value={form.issue}
                  onChange={(e) => setForm({ ...form, issue: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white focus:outline-none focus:border-[#00BFFF] text-sm"
                >
                  <option>Purana Design & Low Leads</option>
                  <option>Mobile Friendly Nahi Hai</option>
                  <option>Bahut Slow Loading Speed</option>
                  <option>WordPress/Old Tech se Next.js par Shift Karna Hai</option>
                </select>
              </div>

              <textarea
                rows="3"
                placeholder="Koi specific design reference ya requirement (optional)..."
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder:text-neutral-500 text-sm focus:outline-none focus:border-[#00BFFF]"
              />

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#00BFFF] hover:bg-[#00a6dd] text-slate-950 font-bold text-sm sm:text-base transition shadow-lg shadow-[#00BFFF]/20 cursor-pointer"
              >
                Request Free Redesign Plan via WhatsApp
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}