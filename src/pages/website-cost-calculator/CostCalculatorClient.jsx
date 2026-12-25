"use client";

import { useState } from "react";

const WHATSAPP_NUMBER = "918824744976";

const WEBSITE_TYPES = [
  { id: "landing", name: "Landing Page", basePrice: 7999, desc: "Single page lead generation site" },
  { id: "business", name: "Business Website", basePrice: 14999, desc: "Company profile & services" },
  { id: "ecommerce", name: "E-Commerce Store", basePrice: 29999, desc: "Online store with cart & orders" },
  { id: "webapp", name: "Custom Web App", basePrice: 49999, desc: "SaaS, portal ya custom dashboard" },
];

const ADDONS = [
  { id: "seo", name: "Advanced Google SEO Setup", price: 4500 },
  { id: "payment", name: "Payment Gateway (Razorpay/Stripe)", price: 3500 },
  { id: "ai_chat", name: "AI Chatbot Integration", price: 6000 },
  { id: "cms", name: "Admin Dashboard / CMS", price: 5000 },
  { id: "speed", name: "Core Web Vitals Speed Boost", price: 3000 },
  { id: "whatsapp", name: "WhatsApp Automation & CRM", price: 4000 },
];

export default function CostCalculatorClient() {
  const [selectedType, setSelectedType] = useState(WEBSITE_TYPES[1]);
  const [pages, setPages] = useState(5);
  const [selectedAddons, setSelectedAddons] = useState(["seo"]);
  const [timeline, setTimeline] = useState("standard");
  const [userBudget, setUserBudget] = useState(25000);
  const [contact, setContact] = useState({ name: "", phone: "", email: "" });
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const extraPagesCost = Math.max(0, pages - 3) * 1200;
  const selectedAddonsList = ADDONS.filter((a) => selectedAddons.includes(a.id));
  const addonsCost = selectedAddonsList.reduce((sum, item) => sum + item.price, 0);
  const subtotal = selectedType.basePrice + extraPagesCost + addonsCost;
  const totalCost = timeline === "express" ? Math.round(subtotal * 1.2) : subtotal;
  const fitsBudget = userBudget >= totalCost;

  const handleSubmit = (e) => {
    e.preventDefault();
    const addonNames =
      selectedAddonsList.length > 0
        ? selectedAddonsList.map((a) => a.name).join(", ")
        : "None";

    const message = `*New Website Cost Enquiry - SenaKri X*

*Customer Details:*
• Name: ${contact.name}
• Phone: ${contact.phone}
• Email: ${contact.email}

*Project Requirements:*
• Website Type: ${selectedType.name}
• Total Pages: ${pages}
• Add-ons: ${addonNames}
• Delivery Speed: ${timeline === "express" ? "Express (+20%)" : "Standard (2-3 Weeks)"}
• Customer Budget: ₹${userBudget.toLocaleString("en-IN")}
• *Estimated Cost: ₹${totalCost.toLocaleString("en-IN")}*`;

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
            SenaKrix Transparent Pricing
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Website Cost <span className="text-[#00BFFF]">Calculator</span>
          </h1>
          <p className="mt-4 text-neutral-400 text-base sm:text-lg">
            Apna budget aur requirements select karein aur turant apni website ka exact estimate dekhein.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Controls */}
          <div className="lg:col-span-7 space-y-8 bg-neutral-950 border border-neutral-800 rounded-2xl p-5 sm:p-8">
            <div>
              <h2 className="text-lg sm:text-xl font-bold mb-4 text-white">1. Website Type Chunein</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {WEBSITE_TYPES.map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setSelectedType(type)}
                    className={`text-left p-4 rounded-xl border transition cursor-pointer ${
                      selectedType.id === type.id
                        ? "border-[#00BFFF] bg-[#00BFFF]/10 ring-1 ring-[#00BFFF]"
                        : "border-neutral-800 bg-black hover:border-[#00BFFF]/50"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-white">{type.name}</span>
                      <span className="text-sm text-[#00BFFF] font-bold">
                        ₹{type.basePrice.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-400 mt-1">{type.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-lg sm:text-xl font-bold text-white">2. Kitne Pages Chahiye?</h2>
                <span className="px-3 py-1 rounded-lg bg-[#00BFFF]/15 text-[#00BFFF] font-bold text-sm">
                  {pages} Pages
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="30"
                value={pages}
                onChange={(e) => setPages(Number(e.target.value))}
                className="w-full accent-[#00BFFF] cursor-pointer"
              />
              <div className="flex justify-between text-xs text-neutral-500 mt-1">
                <span>1 Page</span>
                <span>15 Pages</span>
                <span>30+ Pages</span>
              </div>
            </div>

            <div>
              <h2 className="text-lg sm:text-xl font-bold mb-4 text-white">3. Extra Features Add Karein</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ADDONS.map((addon) => {
                  const active = selectedAddons.includes(addon.id);
                  return (
                    <label
                      key={addon.id}
                      className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition ${
                        active
                          ? "border-[#00BFFF] bg-[#00BFFF]/10"
                          : "border-neutral-800 bg-black hover:border-[#00BFFF]/50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={active}
                          onChange={() => toggleAddon(addon.id)}
                          className="w-4 h-4 accent-[#00BFFF]"
                        />
                        <span className="text-sm font-medium text-neutral-200">{addon.name}</span>
                      </div>
                      <span className="text-xs font-semibold text-neutral-400">
                        +₹{addon.price.toLocaleString("en-IN")}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h2 className="text-base font-bold mb-3 text-white">4. Delivery Speed</h2>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setTimeline("standard")}
                    className={`flex-1 py-2.5 px-3 rounded-xl border text-sm font-medium transition cursor-pointer ${
                      timeline === "standard"
                        ? "border-[#00BFFF] bg-[#00BFFF]/15 text-white font-semibold"
                        : "border-neutral-800 bg-black text-neutral-400"
                    }`}
                  >
                    Standard (2-3 Weeks)
                  </button>
                  <button
                    type="button"
                    onClick={() => setTimeline("express")}
                    className={`flex-1 py-2.5 px-3 rounded-xl border text-sm font-medium transition cursor-pointer ${
                      timeline === "express"
                        ? "border-[#00BFFF] bg-[#00BFFF]/15 text-white font-semibold"
                        : "border-neutral-800 bg-black text-neutral-400"
                    }`}
                  >
                    Express (+20%)
                  </button>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <h2 className="text-base font-bold text-white">5. Aapka Budget</h2>
                  <span className="text-sm font-bold text-[#00BFFF]">
                    ₹{userBudget.toLocaleString("en-IN")}
                  </span>
                </div>
                <input
                  type="range"
                  min="8000"
                  max="150000"
                  step="1000"
                  value={userBudget}
                  onChange={(e) => setUserBudget(Number(e.target.value))}
                  className="w-full accent-[#00BFFF] cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Right Summary Card */}
          <div className="lg:col-span-5 bg-neutral-950 border border-[#00BFFF]/40 rounded-2xl p-6 sm:p-8 shadow-xl shadow-[#00BFFF]/10 lg:sticky lg:top-24">
            <h3 className="text-xl font-bold mb-4 text-white">Estimated Cost Summary</h3>

            <div className="space-y-3 text-sm border-b border-neutral-800 pb-4">
              <div className="flex justify-between">
                <span className="text-neutral-400">{selectedType.name}</span>
                <span className="font-semibold text-white">₹{selectedType.basePrice.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Pages ({pages})</span>
                <span className="font-semibold text-white">₹{extraPagesCost.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Selected Add-ons ({selectedAddons.length})</span>
                <span className="font-semibold text-white">₹{addonsCost.toLocaleString("en-IN")}</span>
              </div>
              {timeline === "express" && (
                <div className="flex justify-between text-amber-400 font-medium">
                  <span>Express Delivery Charge (20%)</span>
                  <span>+₹{Math.round(subtotal * 0.2).toLocaleString("en-IN")}</span>
                </div>
              )}
            </div>

            <div className="my-5">
              <p className="text-neutral-400 text-xs uppercase tracking-wider font-semibold">Estimated Total</p>
              <p className="text-4xl font-extrabold text-white mt-1">
                ₹{totalCost.toLocaleString("en-IN")}
              </p>
              <div
                className={`mt-3 text-xs font-medium px-3 py-2 rounded-lg border ${
                  fitsBudget
                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                    : "bg-amber-500/10 border-amber-500/30 text-amber-300"
                }`}
              >
                {fitsBudget
                  ? `Badhai ho! Yeh plan aapke ₹${userBudget.toLocaleString("en-IN")} budget me fit baith raha hai.`
                  : "Yeh estimate aapke budget se thoda upar hai. Hum customization se price adjust kar sakte hain!"}
              </div>
            </div>

            {submitted ? (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-neutral-200 text-sm space-y-3">
                <p>
                  Thank you <strong>{contact.name}</strong>! WhatsApp open ho raha hai (Estimated Cost: ₹
                  {totalCost.toLocaleString("en-IN")}).
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block w-full text-center py-2.5 px-4 rounded-lg bg-[#00BFFF] hover:bg-[#00a6dd] text-slate-950 font-bold transition"
                >
                  Open WhatsApp & Send Enquiry
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="w-full text-xs text-neutral-400 underline cursor-pointer"
                >
                  Edit Estimate
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <input
                  type="text"
                  required
                  placeholder="Aapka Naam"
                  value={contact.name}
                  onChange={(e) => setContact({ ...contact, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder:text-neutral-500 text-sm focus:outline-none focus:border-[#00BFFF]"
                />
                <input
                  type="tel"
                  required
                  placeholder="WhatsApp / Mobile Number"
                  value={contact.phone}
                  onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder:text-neutral-500 text-sm focus:outline-none focus:border-[#00BFFF]"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={contact.email}
                  onChange={(e) => setContact({ ...contact, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder:text-neutral-500 text-sm focus:outline-none focus:border-[#00BFFF]"
                />
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-[#00BFFF] hover:bg-[#00a6dd] font-bold text-slate-950 transition shadow-lg shadow-[#00BFFF]/20 cursor-pointer"
                >
                  Send Enquiry on WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}