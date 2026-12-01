"use client";

import { useState } from "react";
import { Clock, MapPin, Navigation, Phone } from "lucide-react";

const STORES = [
  { city: "Jaipur", name: "Kanak Flagship, Johari Bazaar", address: "142, Johari Bazaar, near Hawa Mahal, Jaipur 302003", phone: "+91 98765 43210" },
  { city: "Jaipur", name: "Kanak, C-Scheme", address: "G-12, Ashok Marg, C-Scheme, Jaipur 302001", phone: "+91 98765 43211" },
  { city: "Delhi", name: "Kanak, Khan Market", address: "38, Middle Lane, Khan Market, New Delhi 110003", phone: "+91 98765 43212" },
  { city: "Mumbai", name: "Kanak, Bandra West", address: "Shop 4, Hill Road, Bandra West, Mumbai 400050", phone: "+91 98765 43213" },
  { city: "Bengaluru", name: "Kanak, Indiranagar", address: "560, 100 Feet Road, Indiranagar, Bengaluru 560038", phone: "+91 98765 43214" },
  { city: "Pune", name: "Kanak, Koregaon Park", address: "Lane 6, North Main Road, Koregaon Park, Pune 411001", phone: "+91 98765 43215" },
  { city: "Hyderabad", name: "Kanak, Banjara Hills", address: "Road No. 1, Banjara Hills, Hyderabad 500034", phone: "+91 98765 43216" },
  { city: "Ahmedabad", name: "Kanak, CG Road", address: "Shop 9, CG Road, Navrangpura, Ahmedabad 380009", phone: "+91 98765 43217" },
];

export default function StoreList() {
  const cities = ["All", ...Array.from(new Set(STORES.map((s) => s.city)))];
  const [city, setCity] = useState("All");
  const list = city === "All" ? STORES : STORES.filter((s) => s.city === city);
  return (
    <div className="not-prose">
      <div className="mb-6 flex flex-wrap gap-2">
        {cities.map((c) => (
          <button key={c} onClick={() => setCity(c)} className={`rounded-full border px-4 py-1.5 text-sm ${city === c ? "border-ink bg-ink text-white" : "border-line hover:border-ink"}`}>
            {c}
          </button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {list.map((s) => (
          <div key={s.name} className="rounded-xl border border-line p-5">
            <p className="text-xs font-bold uppercase tracking-widest text-kanak-dark">{s.city}</p>
            <p className="mt-1 font-semibold">{s.name}</p>
            <p className="mt-2 flex gap-2 text-sm text-ink/75">
              <MapPin size={16} className="mt-0.5 shrink-0" /> {s.address}
            </p>
            <p className="mt-1 flex gap-2 text-sm text-ink/75">
              <Clock size={16} className="mt-0.5" /> 11:00 AM – 9:00 PM, all days
            </p>
            <p className="mt-1 flex gap-2 text-sm text-ink/75">
              <Phone size={16} className="mt-0.5" /> {s.phone}
            </p>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.address)}`} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-kanak-dark">
              <Navigation size={14} /> Get directions
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
