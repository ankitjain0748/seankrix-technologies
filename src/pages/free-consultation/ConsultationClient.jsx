"use client";

import { useEffect, useState } from "react";

const WHATSAPP_NUMBER = "918824744976";

const TIME_SLOTS = ["10:30 AM", "12:00 PM", "02:30 PM", "04:00 PM", "06:00 PM", "07:30 PM"];
const TOPICS = ["New Website", "Website Redesign", "AI Automation", "SEO & Growth", "Maintenance Plan"];
const MODES = ["Google Meet", "Phone Call", "WhatsApp Video"];

export default function ConsultationClient() {
  const [topic, setTopic] = useState("New Website");
  const [mode, setMode] = useState("Google Meet");
  const [date, setDate] = useState("");
  const [minDate, setMinDate] = useState("");
  const [slot, setSlot] = useState("12:00 PM");
  const [details, setDetails] = useState({ name: "", phone: "", email: "", notes: "" });
  const [booked, setBooked] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");

  useEffect(() => {
    setMinDate(new Date().toISOString().split("T")[0]);
  }, []);

  const handleBook = (e) => {
    e.preventDefault();
    const message = `*Free 1-on-1 Consultation Booking - SenaKri X*

*Customer Details:*
• Name: ${details.name}
• Phone: ${details.phone}
• Email: ${details.email}

*Meeting Details:*
• Topic: ${topic}
• Mode: ${mode}
• Date: ${date}
• Time Slot: ${slot} (IST)
• Project Notes: ${details.notes || "N/A"}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    setWhatsappUrl(url);
    setBooked(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="bg-black text-white pt-24 pb-14 sm:pt-28 sm:pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#00BFFF]/10 border border-[#00BFFF]/40 text-[#00BFFF] text-xs sm:text-sm font-semibold mb-3">
            30-Min Free Strategy Session
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
            Book Your <span className="text-[#00BFFF]">Free Consultation</span>
          </h1>
          <p className="mt-3 text-neutral-400 text-sm sm:text-base">
            Bina kisi obligation ke SenaKri X team ke saath apna project idea, timeline aur budget discuss karein.
          </p>
        </div>

        <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-5 sm:p-8 lg:p-10">
          {booked ? (
            <div className="text-center py-8 space-y-4 max-w-md mx-auto">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#00BFFF]/15 text-[#00BFFF] flex items-center justify-center text-3xl font-bold">
                ✓
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">Consultation Request Ready!</h2>
              <p className="text-neutral-400 text-sm sm:text-base">
                <strong className="text-white">{details.name}</strong>, aapki{" "}
                <strong className="text-white">{mode}</strong> meeting{" "}
                <strong className="text-white">{date}</strong> ko{" "}
                <strong className="text-white">{slot}</strong> par{" "}
                <strong className="text-[#00BFFF]">{topic}</strong> ke liye WhatsApp par bheji ja rahi hai.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-full py-3.5 px-6 rounded-xl bg-[#00BFFF] hover:bg-[#00a6dd] text-slate-950 font-bold text-sm transition"
              >
                Open WhatsApp & Confirm Slot
              </a>
              <button
                type="button"
                onClick={() => setBooked(false)}
                className="w-full py-2.5 px-6 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-300 text-xs sm:text-sm font-semibold transition cursor-pointer"
              >
                Reschedule / Book Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleBook} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-white mb-2">1. Topic Select Karein</label>
                  <div className="flex flex-wrap gap-2">
                    {TOPICS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTopic(t)}
                        className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold border transition cursor-pointer ${
                          topic === t
                            ? "bg-[#00BFFF] border-[#00BFFF] text-slate-950"
                            : "bg-black border-neutral-800 text-neutral-400 hover:border-[#00BFFF]/60"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-white mb-2">2. Meeting Mode</label>
                  <div className="grid grid-cols-3 gap-2">
                    {MODES.map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMode(m)}
                        className={`py-2.5 px-2 rounded-lg text-xs sm:text-sm font-semibold border transition cursor-pointer ${
                          mode === m
                            ? "bg-[#00BFFF]/15 border-[#00BFFF] text-[#00BFFF]"
                            : "bg-black border-neutral-800 text-neutral-400 hover:border-[#00BFFF]/60"
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-white mb-2">3. Date Chunein</label>
                  <input
                    type="date"
                    required
                    min={minDate}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white text-sm focus:outline-none focus:border-[#00BFFF] [color-scheme:dark]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-white mb-2">4. Time Slot (IST)</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {TIME_SLOTS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSlot(s)}
                        className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold border transition cursor-pointer ${
                          slot === s
                            ? "bg-[#00BFFF] border-[#00BFFF] text-slate-950"
                            : "bg-black border-neutral-800 text-neutral-400 hover:border-[#00BFFF]/60"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-4 bg-black p-5 sm:p-6 rounded-2xl border border-[#00BFFF]/40">
                <h2 className="text-lg font-bold text-white">5. Aapki Details</h2>
                <input
                  type="text"
                  required
                  placeholder="Full Name *"
                  value={details.name}
                  onChange={(e) => setDetails({ ...details, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-neutral-950 border border-neutral-800 text-white placeholder:text-neutral-500 text-sm focus:outline-none focus:border-[#00BFFF]"
                />
                <input
                  type="tel"
                  required
                  placeholder="WhatsApp / Mobile Number *"
                  value={details.phone}
                  onChange={(e) => setDetails({ ...details, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-neutral-950 border border-neutral-800 text-white placeholder:text-neutral-500 text-sm focus:outline-none focus:border-[#00BFFF]"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address *"
                  value={details.email}
                  onChange={(e) => setDetails({ ...details, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-neutral-950 border border-neutral-800 text-white placeholder:text-neutral-500 text-sm focus:outline-none focus:border-[#00BFFF]"
                />
                <textarea
                  rows="4"
                  placeholder="Apne business ya project ke baare me thoda batayein (optional)..."
                  value={details.notes}
                  onChange={(e) => setDetails({ ...details, notes: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-neutral-950 border border-neutral-800 text-white placeholder:text-neutral-500 text-sm focus:outline-none focus:border-[#00BFFF]"
                />

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-[#00BFFF] hover:bg-[#00a6dd] font-bold text-slate-950 transition shadow-lg shadow-[#00BFFF]/20 cursor-pointer"
                >
                  Confirm Consultation via WhatsApp
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}