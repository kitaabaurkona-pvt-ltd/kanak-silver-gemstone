"use client";

import { useState } from "react";
import { createSupabaseBrowser } from "@/lib/supabase/client";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "done" | "error">("idle");
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        if (!/^\S+@\S+\.\S+$/.test(email)) return setState("error");
        const sb = createSupabaseBrowser();
        if (sb) await sb.from("newsletter_subscribers").insert({ email }).then(() => {});
        setState("done");
      }}
      className="flex w-full flex-col gap-2 sm:flex-row"
    >
      {state === "done" ? (
        <p className="rounded-lg bg-white/10 px-4 py-3 text-sm">Welcome to the circle! Use code <b className="text-kanak-light">KANAK15</b> on your first order.</p>
      ) : (
        <>
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setState("idle");
            }}
            placeholder="Enter your email address"
            className="flex-1 rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-sm outline-none placeholder:text-white/50 focus:border-kanak-light"
            aria-label="Email address"
          />
          <button className="btn-gold">Subscribe</button>
        </>
      )}
      {state === "error" && <p className="text-xs text-rose">Please enter a valid email.</p>}
    </form>
  );
}
