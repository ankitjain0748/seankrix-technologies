"use client";

import { useRef, useState } from "react";

const WHATSAPP_NUMBER = "918824744976";

const AI_SOLUTIONS = [
  {
    id: "chatbot",
    tag: "24/7 Support",
    title: "AI Website & WhatsApp Chatbot",
    desc: "Customers ke sawalon ka turant jawab de, appointment book kare aur Hindi/English me leads capture kare.",
    benefit: "70% Support Cost Bachayein",
  },
  {
    id: "automation",
    tag: "Workflow",
    title: "Lead & CRM Automation",
    desc: "Website form ya ads se aane wali har lead ko automatically WhatsApp message, email aur Google Sheet/CRM me sync karein.",
    benefit: "Zero Missed Leads",
  },
  {
    id: "voice",
    tag: "AI Agents",
    title: "Custom AI Business Assistants",
    desc: "Aapke PDFs, pricing aur company data par trained internal AI tool jo quotes, emails aur reports seconds me banaye.",
    benefit: "3x Faster Team Productivity",
  },
  {
    id: "content",
    tag: "Marketing AI",
    title: "AI Content & SEO Engine",
    desc: "Product descriptions, social media posts aur SEO blogs generate karne ke liye custom AI pipeline.",
    benefit: "10x Faster Content Output",
  },
];

export default function AiSolutionsClient() {
  const [selectedTool, setSelectedTool] = useState("AI Website & WhatsApp Chatbot");
  const [form, setForm] = useState({ name: "", company: "", phone: "", email: "", requirement: "" });
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const formRef = useRef(null);

  const handleSelectTool = (title) => {
    setSelectedTool(title);
    setSubmitted(false);
  };

  const handleDemo = (e) => {
    e.preventDefault();
    const message = `*AI Business Solutions Demo Request - SenaKri X*

*Selected AI Solution:*
• ${selectedTool}

*Customer Details:*
• Name: ${form.name}
• Company: ${form.company || "N/A"}
• Phone: ${form.phone}
• Email: ${form.email}
• Automation Requirement: ${form.requirement || "N/A"}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    setWhatsappUrl(url);
    setSubmitted(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="bg-black text-white pt-24 pb-14 sm:pt-28 sm:pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#00BFFF]/10 border border-[#00BFFF]/40 text-[#00BFFF] text-xs sm:text-sm font-semibold mb-4">
            Next-Gen Automation by SenaKri X
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            AI Business Solutions & <span className="text-[#00BFFF]">Smart Automation</span>
          </h1>
          <p className="mt-4 text-neutral-400 text-sm sm:text-lg">
            Manual kaam band karein aur AI ko kaam par lagayein. Sales badhane, customer support fast karne aur daily operations automate karne ke liye custom AI tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {AI_SOLUTIONS.map((item) => {
            const active = selectedTool === item.title;
            return (
              <div
                key={item.id}
                onClick={() => handleSelectTool(item.title)}
                className={`cursor-pointer p-6 sm:p-8 rounded-2xl border transition flex flex-col justify-between ${
                  active
                    ? "bg-[#00BFFF]/10 border-2 border-[#00BFFF] shadow-lg shadow-[#00BFFF]/10"
                    : "bg-neutral-950 border-neutral-800 hover:border-[#00BFFF]/50"
                }`}
              >
                <div>
                  <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-md bg-[#00BFFF]/15 text-[#00BFFF] text-xs font-bold">
                      {item.tag}
                    </span>
                    <span className="text-xs font-semibold text-emerald-400">{item.benefit}</span>
                  </div>
                  <h2 className="text-xl font-bold text-white">{item.title}</h2>
                  <p className="text-neutral-400 text-sm mt-2 leading-relaxed">{item.desc}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-neutral-800 flex items-center justify-between">
                  <span className={`text-xs font-bold ${active ? "text-[#00BFFF]" : "text-neutral-500"}`}>
                    {active ? "✓ Selected for Demo" : "Click to Select"}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectTool(item.title);
                      formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
                    }}
                    className="text-xs font-bold text-[#00BFFF] hover:underline cursor-pointer"
                  >
                    Book Demo →
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div
          ref={formRef}
          className="bg-neutral-950 border border-neutral-800 rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Apne Business Ke Liye Live AI Demo Dekhein
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base">
              Selected Solution:{" "}
              <span className="inline-block mt-1 px-2.5 py-0.5 rounded-md bg-[#00BFFF]/15 text-[#00BFFF] font-bold">
                {selectedTool}
              </span>
            </p>
            <ul className="space-y-2.5 text-sm text-neutral-300 pt-1">
              <li className="flex items-start gap-2">
                <span className="text-[#00BFFF] font-extrabold">✓</span>
                <span>Aapke industry ke hisab se custom AI setup</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#00BFFF] font-extrabold">✓</span>
                <span>Existing website, CRM aur WhatsApp se easy integration</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#00BFFF] font-extrabold">✓</span>
                <span>Zero technical headache — complete setup by SenaKri X</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7 bg-black p-5 sm:p-7 rounded-2xl border border-[#00BFFF]/40">
            {submitted ? (
              <div className="p-4 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#00BFFF]/15 text-[#00BFFF] flex items-center justify-center text-2xl font-bold">
                  ✓
                </div>
                <h3 className="text-xl font-bold text-white">AI Demo Request Ready!</h3>
                <p className="text-sm text-neutral-400">
                  Thank you <strong className="text-white">{form.name}</strong>!{" "}
                  <strong className="text-[#00BFFF]">{selectedTool}</strong> ke live demo ke liye WhatsApp enquiry open ho gayi hai.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block w-full py-3 px-5 rounded-xl bg-[#00BFFF] hover:bg-[#00a6dd] text-slate-950 font-bold text-sm transition"
                >
                  Open WhatsApp & Request Demo
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="w-full py-2.5 px-5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-300 text-xs sm:text-sm font-semibold cursor-pointer transition"
                >
                  Request Another Solution Demo
                </button>
              </div>
            ) : (
              <form onSubmit={handleDemo} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Your Name *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="px-4 py-3 rounded-xl bg-neutral-950 border border-neutral-800 text-white placeholder:text-neutral-500 text-sm focus:outline-none focus:border-[#00BFFF]"
                />
                <input
                  type="text"
                  placeholder="Business / Company Name"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="px-4 py-3 rounded-xl bg-neutral-950 border border-neutral-800 text-white placeholder:text-neutral-500 text-sm focus:outline-none focus:border-[#00BFFF]"
                />
                <input
                  type="tel"
                  required
                  placeholder="WhatsApp / Mobile Number *"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="px-4 py-3 rounded-xl bg-neutral-950 border border-neutral-800 text-white placeholder:text-neutral-500 text-sm focus:outline-none focus:border-[#00BFFF]"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address *"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="px-4 py-3 rounded-xl bg-neutral-950 border border-neutral-800 text-white placeholder:text-neutral-500 text-sm focus:outline-none focus:border-[#00BFFF]"
                />
                <textarea
                  rows="3"
                  placeholder="Aap kaunsa manual kaam automate karna chahte hain?"
                  value={form.requirement}
                  onChange={(e) => setForm({ ...form, requirement: e.target.value })}
                  className="sm:col-span-2 px-4 py-3 rounded-xl bg-neutral-950 border border-neutral-800 text-white placeholder:text-neutral-500 text-sm focus:outline-none focus:border-[#00BFFF]"
                />
                <button
                  type="submit"
                  className="sm:col-span-2 py-3.5 rounded-xl bg-[#00BFFF] hover:bg-[#00a6dd] font-bold text-slate-950 transition shadow-lg shadow-[#00BFFF]/20 cursor-pointer"
                >
                  Request Custom AI Demo on WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}