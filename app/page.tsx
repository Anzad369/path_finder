'use client';

import { useState } from 'react';

export default function Home() {
  const [formData, setFormData] = useState({
    destination: '',
    duration: '3',
    budget: 'Moderate',
    specialInstructions: '',
  });
  const [loading, setLoading] = useState(false);
  const [tripPlan, setTripPlan] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTripPlan(null);

    try {
      const response = await fetch('/api/generate-trip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      setTripPlan(data);
    } catch (error) {
      console.error('Error generating path:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col items-center py-12 px-4 selection:bg-sky-200 selection:text-sky-900">
      {/* Brand Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-black tracking-tight bg-gradient-to-r from-sky-500 via-indigo-500 to-coral-500 bg-clip-text text-transparent sm:text-5xl">
          PATH FINDER
        </h1>
        <p className="mt-2 text-sm text-slate-500 max-w-sm font-medium">
          Select your baseline options and map your next bright escape.
        </p>
      </div>

      {/* Configuration Panel */}
      <div className="w-full max-w-2xl bg-white border border-slate-200 rounded-2xl p-6 shadow-xl shadow-slate-100">
        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Destination Entry */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Where to?</label>
            <input
              type="text"
              required
              placeholder="e.g. Kyoto, Japan or Kochi, Kerala"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:bg-white transition-all"
              value={formData.destination}
              onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
            />
          </div>

          {/* Quick Select Parameters Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Duration</label>
              <select
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-700 focus:outline-none focus:border-sky-500 focus:bg-white transition-all"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              >
                {[1, 2, 3, 5, 7, 10].map((day) => (
                  <option key={day} value={day}>{day} {day === 1 ? 'Day' : 'Days'}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Budget Setup</label>
              <select
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-700 focus:outline-none focus:border-sky-500 focus:bg-white transition-all"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
              >
                <option value="Budget / Backpacker">Budget</option>
                <option value="Moderate">Moderate</option>
                <option value="Luxury">Luxury</option>
              </select>
            </div>
          </div>

          {/* Special Add-ons Area */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Custom Requirements & Add-ons (Optional)
            </label>
            <textarea
              rows={3}
              placeholder="e.g., We love quiet minimalist cafes, want to focus heavily on automobile photography spots, and need a relaxed pace on Day 2..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:bg-white transition-all resize-none leading-relaxed"
              value={formData.specialInstructions}
              onChange={(e) => setFormData({ ...formData, specialInstructions: e.target.value })}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-extrabold py-3.5 px-4 rounded-xl hover:opacity-95 shadow-md shadow-sky-100 transition-all disabled:opacity-40 tracking-wide"
          >
            {loading ? 'Mapping Custom Path...' : 'Generate Personalized Itinerary'}
          </button>
        </form>
      </div>

      {/* Results Components */}
      {tripPlan && (
        <div className="w-full max-w-2xl mt-12 space-y-8 animate-fade-in">
          
          {/* Header Imagery */}
          <div className="relative h-64 w-full rounded-2xl overflow-hidden border border-slate-100 shadow-xl">
            <img 
              src={`https://images.unsplash.com/photo-1542051841857-5f90071e7989?q=80&w=1000&auto=format&fit=crop&sig=${tripPlan.imageSearchKeyword}`}
              alt={tripPlan.tripName}
              className="absolute inset-0 w-full h-full object-cover brightness-[0.6] contrast-[1.05]"
              onError={(e) => {
                e.currentTarget.src = "https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1000&auto=format&fit=crop";
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="text-[10px] font-bold tracking-widest text-white uppercase bg-sky-500 px-2.5 py-1 rounded-full shadow-sm">
                Custom Route Map
              </span>
              <h2 className="text-3xl font-black text-white mt-2.5 tracking-tight drop-shadow-sm">{tripPlan.tripName}</h2>
              <p className="text-xs text-slate-200 mt-1 font-medium">Estimated Financial Target: {tripPlan.estimatedBudget}</p>
            </div>
          </div>

          {/* Packing & Warnings Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">🧳 Packing Essentials</h3>
              <div className="flex flex-wrap gap-2">
                {tripPlan.packingEssentials?.map((item: string, idx: number) => (
                  <span key={idx} className="bg-slate-50 border border-slate-200 text-slate-600 px-3 py-1.5 rounded-xl text-xs font-medium">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-sm">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-600 font-semibold">⚠️ Insider Tips & Warnings</h3>
              <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                {tripPlan.localPrecautions?.map((info: any, idx: number) => (
                  <div key={idx} className="text-xs leading-relaxed">
                    <strong className="text-slate-700">{info.title}:</strong> <span className="text-slate-500">{info.advice}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Master Timeline */}
          <div className="space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 px-1">📅 Scheduled Route Timeline</h3>
            {tripPlan.itinerary?.map((dayObj: any) => (
              <div key={dayObj.day} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                <div className="bg-slate-50 px-5 py-3 border-b border-slate-200 flex justify-between items-center">
                  <span className="text-sm font-bold text-sky-600">Day {dayObj.day}</span>
                  <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">{dayObj.theme}</span>
                </div>
                <div className="p-5 space-y-5 border-l-2 border-sky-100 ml-6 my-2">
                  {dayObj.activities?.map((activity: any, idx: number) => (
                    <div key={idx} className="relative pl-4">
                      <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-white border-2 border-sky-500 shadow-sm" />
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        {activity.timeOfDay} • <span className="text-sky-600 font-semibold">{activity.estimatedCost}</span>
                      </div>
                      <h4 className="text-sm font-bold text-slate-800 mt-0.5">{activity.activityName}</h4>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">{activity.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      )}
    </div>
  );
}