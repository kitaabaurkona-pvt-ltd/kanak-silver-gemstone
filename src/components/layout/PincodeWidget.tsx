"use client";

import { useState } from "react";
import { MapPin, X } from "lucide-react";
import { useHydrated, useShop } from "@/store/shop";
import { deliveryEstimate } from "@/lib/format";

export default function PincodeWidget() {
  const hydrated = useHydrated();
  const pincode = useShop((s) => s.pincode);
  const setPincode = useShop((s) => s.setPincode);
  const [open, setOpen] = useState(false);
  const [val, setVal] = useState("");
  const [err, setErr] = useState("");

  return (
    <>
      <button onClick={() => setOpen(true)} className="flex items-center gap-2 text-left">
        <MapPin size={20} className="text-kanak" />
        <span className="leading-tight">
          <span className="block text-[11px] text-muted">Where to deliver?</span>
          <span className="block text-xs font-semibold">{hydrated && pincode ? `Pincode ${pincode}` : "Update delivery pincode"}</span>
        </span>
      </button>
      {open && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/40 p-4" onClick={() => setOpen(false)}>
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-2xl font-semibold">Choose your location</h3>
              <button onClick={() => setOpen(false)} aria-label="Close">
                <X size={20} />
              </button>
            </div>
            <p className="mb-4 text-sm text-muted">Enter your pincode to see delivery dates and offers for your area.</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!deliveryEstimate(val)) return setErr("Please enter a valid 6-digit pincode.");
                setPincode(val);
                setOpen(false);
              }}
              className="flex gap-2"
            >
              <input className="input-k" inputMode="numeric" maxLength={6} value={val} onChange={(e) => { setVal(e.target.value.replace(/\D/g, "")); setErr(""); }} placeholder="Enter pincode" />
              <button className="btn-primary px-4">Apply</button>
            </form>
            {err && <p className="mt-2 text-xs text-rose">{err}</p>}
          </div>
        </div>
      )}
    </>
  );
}
