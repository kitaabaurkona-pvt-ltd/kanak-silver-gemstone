import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import ContentShell from "@/components/layout/ContentShell";
import ContactForm from "@/components/pages/ContactForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Contact Us" };

export default function Contact() {
  return (
    <ContentShell title="Contact Us" eyebrow="We're here to help" intro="Questions about an order, sizing or a custom piece? Our team replies within a few hours.">
      <div className="not-prose grid gap-8 md:grid-cols-[1fr_1.3fr]">
        <ul className="space-y-5">
          {[
            [Phone, "Call us", SITE.phone, "10 AM – 8 PM, Mon–Sat"],
            [MessageCircle, "WhatsApp", SITE.whatsapp, "Quick replies, all days"],
            [Mail, "Email", SITE.email, "We reply within 24 hours"],
            [MapPin, "Head office", SITE.address, ""],
          ].map(([Icon, t, v, s]) => {
            const I = Icon as typeof Phone;
            return (
              <li key={t as string} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sand text-kanak-dark">
                  <I size={20} />
                </span>
                <span>
                  <span className="block text-sm font-semibold">{t as string}</span>
                  <span className="block text-sm">{v as string}</span>
                  {s && <span className="block text-xs text-muted">{s as string}</span>}
                </span>
              </li>
            );
          })}
        </ul>
        <ContactForm />
      </div>
    </ContentShell>
  );
}
