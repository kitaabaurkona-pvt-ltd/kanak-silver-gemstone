"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { createSupabaseBrowser } from "@/lib/supabase/client";
import { LogoMark } from "@/components/layout/Logo";
import { STATIC_PREVIEW } from "@/lib/preview";

type Mode = "login" | "signup" | "reset";

export default function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const sp = useSearchParams();
  const rawNext = sp.get("next") ?? "/account";
  const next = rawNext.startsWith("/") && !rawNext.startsWith("//") ? rawNext : "/account";
  const sb = createSupabaseBrowser();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  // Static preview has no /auth/callback route; the browser client exchanges the code on /account instead.
  const callback = (to: string) => (STATIC_PREVIEW ? `${origin}${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${to}` : `${origin}/auth/callback?next=${encodeURIComponent(to)}`);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sb) return setMsg({ ok: false, text: "Login isn't connected yet. Add your Supabase keys to .env.local to enable accounts." });
    setBusy(true);
    setMsg(null);
    if (mode === "login") {
      const { error } = await sb.auth.signInWithPassword({ email: form.email, password: form.password });
      if (error) setMsg({ ok: false, text: error.message });
      else {
        router.push(next);
        router.refresh();
      }
    } else if (mode === "signup") {
      const { data, error } = await sb.auth.signUp({
        email: form.email,
        password: form.password,
        options: { data: { full_name: form.name, phone: form.phone }, emailRedirectTo: callback(next) },
      });
      if (error) setMsg({ ok: false, text: error.message });
      else if (data.session) {
        router.push(next);
        router.refresh();
      } else setMsg({ ok: true, text: "Almost there! Check your inbox to confirm your email address." });
    } else {
      const { error } = await sb.auth.resetPasswordForEmail(form.email, { redirectTo: callback("/account/update-password") });
      setMsg(error ? { ok: false, text: error.message } : { ok: true, text: "If an account exists, a reset link is on its way to your inbox." });
    }
    setBusy(false);
  };

  const google = async () => {
    if (!sb) return setMsg({ ok: false, text: "Login isn't connected yet. Add your Supabase keys to .env.local to enable accounts." });
    await sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: callback(next) } });
  };

  const title = mode === "login" ? "Welcome back" : mode === "signup" ? "Create your account" : "Reset your password";
  const sub = mode === "login" ? "Log in to track orders, save your wishlist and check out faster." : mode === "signup" ? "Join Kanak and get 15% off your first order." : "Enter the email you signed up with.";

  return (
    <div className="grid min-h-[75vh] md:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-ink md:block">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,#3B2A6B,transparent_60%),radial-gradient(circle_at_80%_80%,#94692a55,transparent_50%)]" />
        <div className="relative flex h-full flex-col justify-end p-12 text-white">
          <LogoMark className="mb-6 h-16 w-16" />
          <p className="font-display text-5xl font-semibold leading-tight">Jewellery that tells your story.</p>
          <ul className="mt-6 space-y-2 text-sm text-white/75">
            <li>✦ Track orders and returns in one place</li>
            <li>✦ Save your wishlist across devices</li>
            <li>✦ Members-only early access and offers</li>
          </ul>
        </div>
      </div>
      <div className="flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <h1 className="font-display text-4xl font-semibold">{title}</h1>
          <p className="mt-2 text-sm text-muted">{sub}</p>
          {!sb && <p className="mt-4 rounded-lg bg-sand px-3 py-2 text-xs text-ink/70">Developer note: accounts turn on once Supabase environment variables are set.</p>}

          {mode !== "reset" && (
            <>
              <button onClick={google} className="mt-6 flex w-full items-center justify-center gap-3 rounded-lg border border-line py-3 text-sm font-semibold hover:border-ink">
                <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
                  <path fill="#4285F4" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2.1-1.9 3.3-4.8 3.3-8z" />
                  <path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.7c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.8A11 11 0 0 0 12 23z" />
                  <path fill="#FBBC05" d="M5.8 14.2a6.6 6.6 0 0 1 0-4.3V7.1H2.1a11 11 0 0 0 0 9.9z" />
                  <path fill="#EA4335" d="M12 5.4c1.6 0 3 .6 4.2 1.6l3.1-3.1A11 11 0 0 0 2.1 7.1l3.7 2.8C6.7 7.3 9.1 5.4 12 5.4z" />
                </svg>
                Continue with Google
              </button>
              <div className="my-6 flex items-center gap-3 text-xs text-muted">
                <span className="h-px flex-1 bg-line" /> or with email <span className="h-px flex-1 bg-line" />
              </div>
            </>
          )}

          <form onSubmit={submit} className={`space-y-4 ${mode === "reset" ? "mt-6" : ""}`}>
            {mode === "signup" && (
              <>
                <input required placeholder="Full name" className="input-k" value={form.name} onChange={set("name")} autoComplete="name" />
                <input placeholder="Mobile number (optional)" inputMode="tel" maxLength={10} className="input-k" value={form.phone} onChange={set("phone")} autoComplete="tel-national" />
              </>
            )}
            <input required type="email" placeholder="Email address" className="input-k" value={form.email} onChange={set("email")} autoComplete="email" />
            {mode !== "reset" && (
              <div className="relative">
                <input
                  required
                  minLength={8}
                  type={show ? "text" : "password"}
                  placeholder={mode === "signup" ? "Create a password (min 8 characters)" : "Password"}
                  className="input-k pr-11"
                  value={form.password}
                  onChange={set("password")}
                  autoComplete={mode === "signup" ? "new-password" : "current-password"}
                />
                <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted" aria-label="Toggle password visibility">
                  {show ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            )}
            {mode === "login" && (
              <Link href="/account/reset" className="block text-right text-xs font-semibold text-kanak-dark">
                Forgot password?
              </Link>
            )}
            {msg && <p className={`rounded-lg px-3 py-2 text-sm ${msg.ok ? "bg-emerald/10 text-emerald" : "bg-rose/10 text-rose"}`}>{msg.text}</p>}
            <button disabled={busy} className="btn-primary w-full py-3.5">
              {busy ? "Please wait…" : mode === "login" ? "Log in" : mode === "signup" ? "Create account" : "Send reset link"}
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-muted">
            {mode === "login" ? (
              <>
                New to Kanak?{" "}
                <Link href={`/account/signup?next=${encodeURIComponent(next)}`} className="font-semibold text-ink underline">
                  Create an account
                </Link>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <Link href={`/account/login?next=${encodeURIComponent(next)}`} className="font-semibold text-ink underline">
                  Log in
                </Link>
              </>
            )}
          </p>
          {mode === "signup" && (
            <p className="mt-4 text-center text-[11px] text-muted">
              By creating an account you agree to our <Link href="/policies/terms" className="underline">Terms</Link> and{" "}
              <Link href="/policies/privacy" className="underline">Privacy Policy</Link>.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
