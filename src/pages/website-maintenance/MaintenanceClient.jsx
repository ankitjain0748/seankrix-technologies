"use client";

import { useRef, useState } from "react";

const WHATSAPP_NUMBER = "918824744976";

const PLANS = [
  {
    id: "starter",
    name: "Starter Care",
    monthly: 1999,
    yearly: 1599,
    desc: "Small business websites aur portfolios ke liye.",
    popular: false,
    features: [
      "Weekly Cloud Backups",
      "24/7 Uptime Monitoring",
      "SSL & Security Malware Scan",
      "2 Content Updates / Month",
      "Email Support (24h response)",
    ],
  },
  {
    id: "growth",
    name: "Growth Care",
    monthly: 4499,
    yearly: 3599,
    desc: "Growing companies aur high-traffic websites ke liye.",
    popular: true,
    features: [
      "Daily Automated Backups",
      "Speed & Core Web Vitals Optimization",
      "Plugin / Framework & Bug Fixes",
      "6 Content / Design Updates / Month",
      "Monthly SEO & Traffic Health Report",
      "Priority WhatsApp Support",
    ],
  },
  {
    id: "enterprise",
    name: "E-Commerce & Pro",
    monthly: 8999,
    yearly: 7199,
    desc: "Online stores, SaaS aur custom web apps ke liye.",
    popular: false,
    features: [
      "Real-time Backups & Staging Server",
      "Payment Gateway & Checkout Monitoring",
      "Unlimited Minor Updates & Bug Fixes",
      "Database & Server Performance Tuning",
      "Dedicated Developer Support (2h SLA)",
      "AI Chatbot & Form Monitoring",
    ],
  },
];

export default function MaintenanceClient() {
  const [billing, setBilling] = useState("monthly");
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [form, setForm] = useState({ name: "", url: "", phone: "", email: "" });
  const [sent, setSent] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const formRef = useRef(null);

  const handleSelectPlan = (plan) => {
    const price = billing === "monthly" ? plan.monthly : plan.yearly;
    setSelectedPlan({ name: plan.name, price });
    setSent(false);
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 80);
  };

  const handleRequest = (e) => {
    e.preventDefault();
    const activePlan = PLANS.find((p) => p.name === selectedPlan?.name);
    const activePrice = activePlan
      ? billing === "monthly"
        ? activePlan.monthly
        : activePlan.yearly
      : selectedPlan?.price;

    const message = `*Website Maintenance Plan Enquiry - SenaKri X*

*Plan Details:*
• Selected Plan: ${selectedPlan?.name}
• Billing Cycle: ${billing === "monthly" ? "Monthly" : "Yearly (20% Off)"}
• Plan Price: ₹${activePrice?.toLocaleString("en-IN")}/month

*Customer Details:*
• Name: ${form.name}
• Phone: ${form.phone}
• Email: ${form.email}
• Website URL: ${form.url}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    setWhatsappUrl(url);
    setSent(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="bg-black text-white pt-24 pb-14 sm:pt-28 sm:pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#00BFFF]/10 border border-[#00BFFF]/40 text-[#00BFFF] text-xs sm:text-sm font-semibold mb-3">
            Zero Downtime & Peace of Mind
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
            Monthly Website <span className="text-[#00BFFF]">Maintenance</span> Plans
          </h1>
          <p className="mt-4 text-neutral-400 text-sm sm:text-lg">
            Aap apne business par dhyan dein, aapki website ki security, backups, speed aur updates ki zimmedari SenaKri X ki.
          </p>

          <div className="mt-6 inline-flex items-center p-1 rounded-xl bg-neutral-950 border border-neutral-800">
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition cursor-pointer ${
                billing === "monthly" ? "bg-[#00BFFF] text-slate-950" : "text-neutral-400"
              }`}
            >
              Monthly Billing
            </button>
            <button
              type="button"
              onClick={() => setBilling("yearly")}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition cursor-pointer ${
                billing === "yearly" ? "bg-[#00BFFF] text-slate-950" : "text-neutral-400"
              }`}
            >
              Yearly (Save 20%)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PLANS.map((plan) => {
            const price = billing === "monthly" ? plan.monthly : plan.yearly;
            const isSelected = selectedPlan?.name === plan.name;
            return (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-2xl p-6 sm:p-8 border transition ${
                  plan.popular || isSelected
                    ? "bg-neutral-950 border-2 border-[#00BFFF] shadow-xl shadow-[#00BFFF]/15"
                    : "bg-neutral-950 border-neutral-800 hover:border-[#00BFFF]/50"
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3.5 right-6 px-3 py-1 rounded-full bg-[#00BFFF] text-slate-950 text-xs font-extrabold">
                    Most Popular
                  </span>
                )}

                <div>
                  <h2 className="text-xl font-bold text-white">{plan.name}</h2>
                  <p className="text-xs sm:text-sm text-neutral-400 mt-1">{plan.desc}</p>

                  <div className="my-6 flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-white">
                      ₹{price.toLocaleString("en-IN")}
                    </span>
                    <span className="text-neutral-400 text-sm">/month</span>
                  </div>

                  <ul className="space-y-3 text-sm text-neutral-300 mb-8">
                    {plan.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="text-[#00BFFF] font-extrabold">✓</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectPlan(plan)}
                  className={`w-full py-3 rounded-xl font-bold text-sm transition cursor-pointer ${
                    plan.popular || isSelected
                      ? "bg-[#00BFFF] hover:bg-[#00a6dd] text-slate-950 shadow-lg shadow-[#00BFFF]/20"
                      : "bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white"
                  }`}
                >
                  Choose {plan.name}
                </button>
              </div>
            );
          })}
        </div>

        {selectedPlan && (
          <div
            ref={formRef}
            className="mt-12 max-w-2xl mx-auto bg-neutral-950 border border-[#00BFFF]/50 rounded-2xl p-6 sm:p-8 shadow-xl shadow-[#00BFFF]/10"
          >
            {sent ? (
              <div className="text-center space-y-4 py-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#00BFFF]/15 text-[#00BFFF] flex items-center justify-center text-2xl font-bold">
                  ✓
                </div>
                <h3 className="text-xl font-bold text-white">Plan Request Ready!</h3>
                <p className="text-sm text-neutral-400">
                  <strong className="text-white">{selectedPlan.name}</strong> ({billing}) ke liye aapki WhatsApp enquiry open ho gayi hai.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block w-full py-3 px-5 rounded-xl bg-[#00BFFF] hover:bg-[#00a6dd] text-slate-950 font-bold text-sm transition"
                >
                  Open WhatsApp & Activate Plan
                </a>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="w-full text-xs text-neutral-400 underline cursor-pointer"
                >
                  Edit Details
                </button>
              </div>
            ) : (
              <form onSubmit={handleRequest} className="space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      Activate: <span className="text-[#00BFFF]">{selectedPlan.name}</span>
                    </h3>
                    <p className="text-xs text-neutral-400 capitalize">
                      Billing: {billing} • ₹
                      {(
                        billing === "monthly"
                          ? PLANS.find((p) => p.name === selectedPlan.name)?.monthly
                          : PLANS.find((p) => p.name === selectedPlan.name)?.yearly
                      )?.toLocaleString("en-IN")}
                      /month
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedPlan(null)}
                    className="text-xs text-neutral-400 hover:text-white cursor-pointer"
                  >
                    Close ✕
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder:text-neutral-500 text-sm focus:outline-none focus:border-[#00BFFF]"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="WhatsApp Number *"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder:text-neutral-500 text-sm focus:outline-none focus:border-[#00BFFF]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="email"
                    required
                    placeholder="Email Address *"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder:text-neutral-500 text-sm focus:outline-none focus:border-[#00BFFF]"
                  />
                  <input
                    type="url"
                    required
                    placeholder="Website URL (https://...) *"
                    value={form.url}
                    onChange={(e) => setForm({ ...form, url: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder:text-neutral-500 text-sm focus:outline-none focus:border-[#00BFFF]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#00BFFF] hover:bg-[#00a6dd] text-slate-950 font-bold text-sm transition shadow-lg shadow-[#00BFFF]/20 cursor-pointer"
                >
                  Activate Plan via WhatsApp
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </section>
  );
}