"use client";

import { useState } from "react";

const TIME_SLOTS = ["10:30 AM", "12:00 PM", "02:30 PM", "04:00 PM", "06:00 PM", "07:30 PM"];
const TOPICS = ["New Website", "Website Redesign", "AI Automation", "SEO & Growth", "Maintenance Plan"];
const MODES = ["Google Meet", "Phone Call", "WhatsApp Video"];

export default function ConsultationClient() {
  const [topic, setTopic] = useState("New Website");
  const [mode, setMode] = useState("Google Meet");
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("12:00 PM");
  const [details, setDetails] = useState({ name: "", phone: "", email: "", notes: "" });
  const [booked, setBooked] = useState(false);

  const handleBook = (e) => {
    e.preventDefault();
    setBooked(true);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-400 text-xs sm:text-sm font-semibold mb-3">
            30-Min Free Strategy Session
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold">
            Book Your Free Consultation
          </h1>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            Bina kisi obligation ke SenaKri X team ke saath apna project idea aur growth roadmap discuss karein.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-10">
          {booked ? (
            <div className="text-center py-10 space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-3xl font-bold">
                ✓
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold">Consultation Confirmed!</h2>
              <p className="text-slate-300 max-w-md mx-auto text-sm sm:text-base">
                <strong>{details.name}</strong>, aapki <strong>{mode}</strong> meeting{" "}
                <strong>{date || "Selected Date"}</strong> ko <strong>{slot}</strong> par{" "}
                <strong>{topic}</strong> ke liye confirm ho gayi hai.
              </p>
              <button
                type="button"
                onClick={() => setBooked(false)}
                className="mt-4 px-6 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-sm font-semibold transition"
              >
                Reschedule / Book Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleBook} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Selection */}
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">1. Topic Select Karein</label>
                  <div className="flex flex-wrap gap-2">
                    {TOPICS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTopic(t)}
                        className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium border transition ${
                          topic === t
                            ? "bg-violet-600 border-violet-500 text-white"
                            : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">2. Meeting Mode</label>
                  <div className="grid grid-cols-3 gap-2">
                    {MODES.map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMode(m)}
                        className={`py-2.5 px-2 rounded-lg text-xs sm:text-sm font-medium border transition ${
                          mode === m
                            ? "bg-violet-500/20 border-violet-500 text-violet-300"
                            : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">3. Date Chunein</label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm focus:outline-none focus:border-violet-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">4. Time Slot (IST)</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {TIME_SLOTS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSlot(s)}
                        className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-medium border transition ${
                          slot === s
                            ? "bg-violet-600 border-violet-500 text-white"
                            : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Details */}
              <div className="space-y-4">
                <h2 className="text-lg font-bold">5. Aapki Details</h2>
                <input
                  type="text"
                  required
                  placeholder="Full Name *"
                  value={details.name}
                  onChange={(e) => setDetails({ ...details, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm focus:outline-none focus:border-violet-500"
                />
                <input
                  type="tel"
                  required
                  placeholder="WhatsApp / Mobile Number *"
                  value={details.phone}
                  onChange={(e) => setDetails({ ...details, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm focus:outline-none focus:border-violet-500"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address *"
                  value={details.email}
                  onChange={(e) => setDetails({ ...details, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm focus:outline-none focus:border-violet-500"
                />
                <textarea
                  rows="4"
                  placeholder="Apne business ya project ke baare me thoda batayein (optional)..."
                  value={details.notes}
                  onChange={(e) => setDetails({ ...details, notes: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm focus:outline-none focus:border-violet-500"
                />

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-violet-600 hover:bg-violet-500 font-bold text-white transition shadow-lg shadow-violet-600/20"
                >
                  Confirm Free Consultation
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}