const inrFmt = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

export const inr = (n: number) => inrFmt.format(Math.round(n));

export const discountPct = (price: number, mrp: number) => (mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0);

export function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

export function deliveryEstimate(pincode: string) {
  if (!/^[1-9][0-9]{5}$/.test(pincode)) return null;
  const metro = ["11", "40", "56", "60", "70", "50", "30", "41", "38"].includes(pincode.slice(0, 2));
  const days = metro ? 2 : 3 + (Number(pincode[2]) % 3);
  const d = new Date();
  d.setDate(d.getDate() + days);
  return {
    days,
    date: d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }),
    express: metro,
    cod: true,
  };
}
