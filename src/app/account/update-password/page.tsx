"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createSupabaseBrowser } from "@/lib/supabase/client";

export default function UpdatePassword() {
  const router = useRouter();
  const [pw, setPw] = useState("");
  const [msg, setMsg] = useState("");
  return (
    <div className="container-k flex min-h-[60vh] items-center justify-center">
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const { error } = (await createSupabaseBrowser()?.auth.updateUser({ password: pw })) ?? { error: { message: "Not configured" } };
          if (error) setMsg(error.message);
          else router.push("/account");
        }}
        className="w-full max-w-md space-y-4"
      >
        <h1 className="font-display text-4xl font-semibold">Set a new password</h1>
        <input required minLength={8} type="password" className="input-k" placeholder="New password (min 8 characters)" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="new-password" />
        {msg && <p className="text-sm text-rose">{msg}</p>}
        <button className="btn-primary w-full">Update password</button>
      </form>
    </div>
  );
}
