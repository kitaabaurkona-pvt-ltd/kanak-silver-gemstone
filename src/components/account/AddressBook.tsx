"use client";

import { useEffect, useState } from "react";
import { MapPin, Plus, Trash2 } from "lucide-react";
import { createSupabaseBrowser } from "@/lib/supabase/client";

type Address = { id: string; name: string; phone: string; line1: string; line2: string | null; city: string; state: string; pincode: string; is_default: boolean };
const EMPTY = { name: "", phone: "", line1: "", line2: "", city: "", state: "", pincode: "" };

export default function AddressBook() {
  const [list, setList] = useState<Address[]>([]);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [err, setErr] = useState("");

  const fetchList = async () => {
    const sb = createSupabaseBrowser();
    if (!sb) return [] as Address[];
    const { data } = await sb.from("addresses").select("*").order("created_at");
    return (data as Address[]) ?? [];
  };
  const load = () => fetchList().then(setList);

  useEffect(() => {
    fetchList().then(setList);
  }, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const sb = createSupabaseBrowser();
    if (!sb) return;
    const {
      data: { user },
    } = await sb.auth.getUser();
    const { error } = await sb.from("addresses").insert({ ...form, user_id: user?.id, is_default: list.length === 0 });
    if (error) return setErr(error.message);
    setForm(EMPTY);
    setAdding(false);
    load();
  };

  const del = async (id: string) => {
    await createSupabaseBrowser()?.from("addresses").delete().eq("id", id);
    load();
  };

  return (
    <div>
      <div className="grid gap-4 md:grid-cols-2">
        {list.map((a) => (
          <div key={a.id} className="rounded-xl border border-line p-5">
            <div className="flex items-start justify-between">
              <p className="flex items-center gap-2 font-semibold">
                <MapPin size={16} className="text-kanak-dark" /> {a.name}
                {a.is_default && <span className="rounded bg-sand px-1.5 py-0.5 text-[10px] font-bold uppercase">Default</span>}
              </p>
              <button onClick={() => del(a.id)} className="text-muted hover:text-rose" aria-label="Delete address">
                <Trash2 size={16} />
              </button>
            </div>
            <p className="mt-2 text-sm text-ink/80">
              {a.line1}
              {a.line2 && `, ${a.line2}`}, {a.city}, {a.state} – {a.pincode}
            </p>
            <p className="mt-1 text-sm text-muted">+91 {a.phone}</p>
          </div>
        ))}
        {!adding && (
          <button onClick={() => setAdding(true)} className="flex min-h-36 flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-line text-sm font-semibold hover:border-ink">
            <Plus /> Add new address
          </button>
        )}
      </div>
      {adding && (
        <form onSubmit={save} className="mt-6 grid gap-3 rounded-xl border border-line p-5 md:grid-cols-2">
          {(
            [
              ["name", "Full name"],
              ["phone", "Mobile number"],
              ["line1", "House no., street"],
              ["line2", "Area / locality"],
              ["city", "City"],
              ["state", "State"],
              ["pincode", "Pincode"],
            ] as const
          ).map(([k, l]) => (
            <input key={k} required={k !== "line2"} placeholder={l} className="input-k" value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} />
          ))}
          {err && <p className="text-sm text-rose md:col-span-2">{err}</p>}
          <div className="flex gap-2 md:col-span-2">
            <button className="btn-primary">Save address</button>
            <button type="button" onClick={() => setAdding(false)} className="btn-outline">
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
