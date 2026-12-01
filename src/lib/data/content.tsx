import Link from "next/link";
import { SITE } from "@/lib/site";

export type ContentPage = { title: string; eyebrow?: string; intro?: string; body: React.ReactNode };

export const PAGES: Record<string, ContentPage> = {
  about: {
    title: "Our Story",
    eyebrow: "About Kanak",
    intro: "Born in the gem lanes of Jaipur, made for the way you live today.",
    body: (
      <>
        <p>
          Kanak means gold in Sanskrit. For us, it stands for something precious that lasts. Kanak Silver &amp; Gemstone began in Johari Bazaar, Jaipur, where our family has worked with silver and coloured stones for three generations.
        </p>
        <p>We started Kanak to make that heritage wearable every day: hallmarked 925 sterling silver, natural certified gemstones and honest prices, with no showroom mark-ups.</p>
        <h2>What we stand for</h2>
        <ul>
          <li><b>Real silver, always.</b> Every piece is BIS hallmarked 925 sterling silver.</li>
          <li><b>Natural, certified stones.</b> Our emeralds, rubies, sapphires and semi-precious stones come with a certificate of authenticity.</li>
          <li><b>Handcrafted in India.</b> Our artisans in Jaipur hand-set and finish every design.</li>
          <li><b>Made to last.</b> Anti-tarnish rhodium plating, a 1-year warranty and free lifetime cleaning.</li>
        </ul>
        <h2>Our promise</h2>
        <p>If you don&apos;t love it, send it back within 30 days. We&apos;ll exchange it or refund it, no questions asked.</p>
      </>
    ),
  },
  "size-guide": {
    title: "Size Guide",
    eyebrow: "Find your fit",
    body: (
      <>
        <h2>Ring size</h2>
        <p>Take a ring that fits you well and measure its inner diameter in millimetres. Or wrap a strip of paper around your finger, mark where it overlaps, and measure the length for the circumference.</p>
        <table className="my-4 w-full max-w-lg text-sm">
          <thead><tr className="bg-sand text-left"><th className="p-2">Indian size</th><th className="p-2">Diameter (mm)</th><th className="p-2">Circumference (mm)</th></tr></thead>
          <tbody>
            {[6, 8, 10, 12, 14, 16, 18, 20].map((s) => (
              <tr key={s} className="border-b border-line"><td className="p-2 font-semibold">{s}</td><td className="p-2">{(14.6 + (s - 6) * 0.33).toFixed(1)}</td><td className="p-2">{((14.6 + (s - 6) * 0.33) * Math.PI).toFixed(1)}</td></tr>
            ))}
          </tbody>
        </table>
        <h2>Bracelet size</h2>
        <p>Measure your wrist snugly and add 1.5 cm for a comfortable fit. S = 6.5&quot;, M = 7&quot;, L = 7.5&quot;.</p>
        <h2>Chain length</h2>
        <p>16&quot; sits at the base of the neck, 18&quot; at the collarbone (most popular), and 20&quot; just below the collarbone.</p>
      </>
    ),
  },
  "jewellery-care": {
    title: "Jewellery Care",
    eyebrow: "Keep it shining",
    body: (
      <>
        <p>Sterling silver darkens naturally when it meets air and moisture. A few small habits keep your Kanak pieces bright for years.</p>
        <ul>
          <li>Put your jewellery on last, after perfume, lotion and hairspray.</li>
          <li>Take it off before swimming, showering, the gym or cleaning.</li>
          <li>Store each piece in its zip-lock pouch, away from humidity.</li>
          <li>Wipe gently with the Kanak polishing cloth. Don&apos;t use toothpaste or harsh chemicals.</li>
          <li>Gemstones like pearl, opal and emerald are softer. Avoid knocks and ultrasonic cleaners.</li>
        </ul>
        <p>Visit any Kanak store for free professional cleaning and polishing, for life.</p>
      </>
    ),
  },
  certification: {
    title: "925 Silver & Certification",
    eyebrow: "Authenticity",
    body: (
      <>
        <h2>BIS Hallmarked 925 Silver</h2>
        <p>925 sterling silver is 92.5% pure silver alloyed with 7.5% copper for strength. Every Kanak piece carries a BIS hallmark with the purity grade and a unique HUID.</p>
        <h2>Gemstone certificates</h2>
        <p>Pieces tagged <b>Natural Gemstone</b> ship with a certificate from an independent gem-testing lab, confirming the stone type, weight and that it is natural.</p>
        <h2>Verify your piece</h2>
        <p>Scan the QR code on your certificate or contact <a href={`mailto:${SITE.email}`}>{SITE.email}</a> with your order ID.</p>
      </>
    ),
  },
  "gemstone-guide": {
    title: "Gemstone Guide",
    eyebrow: "Know your stones",
    intro: "Meanings, birth months and care tips for every stone we work with.",
    body: (
      <>
        {[
          ["Emerald", "May", "Wisdom, growth and love. A precious beryl prized for its deep green."],
          ["Ruby", "July", "Passion and courage. The king of gems, in fiery red."],
          ["Sapphire", "September", "Truth and calm. Royal blue corundum, second only to diamond in hardness."],
          ["Amethyst", "February", "Peace and clarity. Violet quartz, believed to calm the mind."],
          ["Garnet", "January", "Protection and friendship. Deep wine-red and very durable."],
          ["Pearl", "June", "Purity and grace. Organic gem formed in freshwater molluscs."],
          ["Moonstone", "June", "Intuition and new beginnings. Shows a soft blue sheen called adularescence."],
          ["Blue Topaz", "December", "Communication and calm. Sky-blue and brilliant."],
          ["Citrine", "November", "Joy and abundance. Sunny golden quartz."],
          ["Opal", "October", "Creativity and inspiration. Shows a play of colour."],
        ].map(([g, m, d]) => (
          <div key={g}>
            <h3>
              {g} <span className="font-normal text-muted">· {m}</span>
            </h3>
            <p>
              {d} <Link href={`/collections/gemstone?gemstone=${encodeURIComponent(g)}`} className="font-semibold text-kanak-dark underline">Shop {g}</Link>
            </p>
          </div>
        ))}
      </>
    ),
  },
  "corporate-gifting": {
    title: "Bulk & Corporate Gifting",
    eyebrow: "For teams and events",
    body: (
      <>
        <p>From Diwali hampers to wedding favours and employee milestones, we create custom silver gifts at scale with your branding.</p>
        <ul>
          <li>Special pricing on 25+ units</li>
          <li>Custom engraving and branded packaging</li>
          <li>Pan-India delivery to multiple addresses</li>
          <li>GST invoicing</li>
        </ul>
        <p>Write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or call {SITE.phone}.</p>
      </>
    ),
  },
  careers: {
    title: "Careers",
    eyebrow: "Join us",
    body: (
      <>
        <p>We&apos;re a growing team of designers, artisans, technologists and storytellers. If you love jewellery and craft, we&apos;d love to hear from you.</p>
        <p>Send your CV to <a href={`mailto:${SITE.email}`}>{SITE.email}</a> with the role in the subject line.</p>
      </>
    ),
  },
};

export const POLICIES: Record<string, ContentPage> = {
  shipping: {
    title: "Shipping Policy",
    body: (
      <>
        <ul>
          <li>Free shipping on all orders above ₹{SITE.freeShippingAbove}. A flat ₹79 fee applies below that.</li>
          <li>Orders are dispatched within 24–48 hours (personalised items: 3–5 days).</li>
          <li>Delivery takes 2–7 working days depending on your pincode. Express delivery is available in metro cities.</li>
          <li>Cash on Delivery is available across most pincodes.</li>
          <li>Every shipment is insured and comes in tamper-proof packaging.</li>
        </ul>
      </>
    ),
  },
  returns: {
    title: "Returns & Exchange",
    body: (
      <>
        <p>We offer a 30-day no-questions-asked return and exchange window from the date of delivery.</p>
        <ul>
          <li>Items must be unused and returned with original packaging, tags and certificates.</li>
          <li>Personalised and engraved items cannot be returned but can be exchanged for a size issue.</li>
          <li>Start a return from <Link href="/account">My Account → Orders</Link> or email us. We arrange the reverse pickup.</li>
          <li>Refunds go to the original payment method within 5–7 working days of quality check. COD orders are refunded to your bank account or as store credit.</li>
        </ul>
      </>
    ),
  },
  refund: {
    title: "Refund Policy",
    body: <p>Refunds are processed within 5–7 working days after your return passes quality check. Prepaid orders are refunded to the source; COD orders are refunded by bank transfer or store credit (with an extra 5% bonus).</p>,
  },
  warranty: {
    title: "Warranty",
    body: (
      <ul>
        <li>1-year warranty on plating and stone setting from the date of purchase.</li>
        <li>Free lifetime cleaning and polishing at Kanak stores.</li>
        <li>The warranty doesn&apos;t cover physical damage, loss, or wear from chemicals and water.</li>
      </ul>
    ),
  },
  privacy: {
    title: "Privacy Policy",
    body: (
      <>
        <p>We collect only what we need to process your orders and improve your experience: your name, contact details, shipping address and order history.</p>
        <p>We never sell your personal data. Payment details are handled by PCI-DSS compliant payment partners and never stored on our servers.</p>
        <p>You can request a copy or deletion of your data at any time by writing to {SITE.email}.</p>
      </>
    ),
  },
  terms: {
    title: "Terms of Service",
    body: (
      <>
        <p>By using this website you agree to these terms. Prices and availability may change without notice. We reserve the right to cancel orders with pricing errors or suspected fraud; any payment will be refunded in full.</p>
        <p>All content, designs and images on this site belong to {SITE.name} and may not be reproduced without permission.</p>
        <p>These terms are governed by the laws of India, with courts in Jaipur, Rajasthan having jurisdiction.</p>
      </>
    ),
  },
};
