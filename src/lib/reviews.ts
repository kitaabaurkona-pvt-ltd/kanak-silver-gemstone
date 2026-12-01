import type { Product, Review } from "@/lib/types";

const NAMES = ["Ananya", "Riya", "Priya S.", "Meera", "Kavya", "Ishita", "Neha R.", "Sneha", "Aditi", "Pooja", "Rahul", "Arjun", "Simran", "Tanvi", "Nisha", "Divya", "Karan", "Shruti"];
const CITIES = ["Jaipur", "Mumbai", "Bengaluru", "Delhi", "Pune", "Hyderabad", "Kolkata", "Chennai", "Ahmedabad", "Lucknow", "Indore", "Chandigarh"];
const TITLES = ["Absolutely stunning", "Better than the pictures", "Perfect gift", "Love the shine", "Elegant and light", "Worth every rupee", "Wear it daily", "Beautiful packaging"];
const BODIES = [
  "The finish is beautiful and it hasn't tarnished at all after weeks of daily wear. The gemstone catches the light so well.",
  "Bought this as a gift for my sister and she loved it. The box and the authenticity card made it feel really premium.",
  "Lightweight, comfortable and very classy. I've had so many compliments at work.",
  "Delivery was quick and the size guide was accurate. Exactly as shown on the website.",
  "The silver quality is excellent and the hallmark is clearly visible. I'll be ordering more.",
  "Gifted it to my wife on our anniversary. She hasn't taken it off since!",
  "The stone is so vibrant in person. Customer care helped me exchange the size with no hassle.",
];

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

export function reviewsFor(p: Product, count = 6): Review[] {
  const h = hash(p.id);
  return Array.from({ length: count }, (_, i) => {
    const k = ((h >>> (i % 24)) + i * 7) >>> 0;
    const d = new Date(Date.UTC(2026, 10, 25) - ((k % 120) + i * 9) * 86400000);
    return {
      id: `${p.id}-r${i}`,
      author: NAMES[k % NAMES.length],
      city: CITIES[(k >>> 3) % CITIES.length],
      rating: i === 4 ? 4 : 5 - ((k >>> 5) % 4 === 0 ? 1 : 0),
      title: TITLES[(k >>> 2) % TITLES.length],
      body: BODIES[(k + i) % BODIES.length],
      date: d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      verified: true,
    };
  });
}

export function ratingBreakdown(p: Product) {
  const five = Math.round(p.reviewCount * (p.rating - 4) * 0.95);
  const four = Math.round((p.reviewCount - five) * 0.7);
  const three = Math.round((p.reviewCount - five - four) * 0.6);
  const two = Math.round((p.reviewCount - five - four - three) * 0.5);
  const one = Math.max(0, p.reviewCount - five - four - three - two);
  return [five, four, three, two, one];
}
