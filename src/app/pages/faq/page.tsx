import type { Metadata } from "next";
import Accordion from "@/components/product/Accordion";
import ContentShell from "@/components/layout/ContentShell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "FAQs" };

const FAQ: [string, string][] = [
  ["Is your jewellery real silver?", "Yes. Every Kanak piece is made in 925 sterling silver and carries a BIS hallmark. Many designs also have an anti-tarnish rhodium plating."],
  ["Are the gemstones natural?", "Pieces tagged 'Natural Gemstone' use natural, lab-certified stones and come with a certificate of authenticity. Zircon accents are clearly labelled."],
  ["Will my jewellery tarnish?", "All silver darkens slightly over time. Our rhodium plating slows this a lot, and you can restore the shine with the polishing cloth included in every order."],
  ["How long does delivery take?", "Orders ship in 24–48 hours and arrive in 2–7 working days. Metro cities get express delivery."],
  ["Do you offer Cash on Delivery?", "Yes, COD is available on most pincodes across India."],
  ["What is your return policy?", "You can return or exchange any item within 30 days of delivery. Personalised items can be exchanged for size only."],
  ["How do I find my ring size?", "Use our size guide, or choose your usual size. Size exchanges are always free."],
  ["Can I engrave my jewellery?", "Yes! Lockets, dog tags and select bracelets can be engraved for free. Look for the 'Personalised' collection."],
  ["Do you have physical stores?", "Yes, we have stores in Jaipur, Delhi, Mumbai, Bengaluru, Pune, Hyderabad and Ahmedabad. See the store locator."],
  ["How can I contact customer care?", `Call or WhatsApp ${SITE.phone} (10 AM – 8 PM), or email ${SITE.email}.`],
];

export default function FaqPage() {
  return (
    <ContentShell title="Frequently Asked Questions" eyebrow="Help centre">
      <div className="not-prose">
        <Accordion items={FAQ.map(([q, a]) => ({ title: q, content: <p>{a}</p> }))} defaultOpen={-1} />
      </div>
    </ContentShell>
  );
}
