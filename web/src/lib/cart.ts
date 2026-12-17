export const LOWER_MEASUREMENT_KEYS = [
  "height",
  "waist",
  "lap",
  "knee",
  "bootmouth",
  "trouserLength",
] as const;

export const UPPER_MEASUREMENT_KEYS = [
  "neck",
  "shoulder",
  "chest",
  "handLength",
  "roundSleeve",
  "topLength",
] as const;

export type LowerMeasurementKey = (typeof LOWER_MEASUREMENT_KEYS)[number];
export type UpperMeasurementKey = (typeof UPPER_MEASUREMENT_KEYS)[number];
export type MeasurementKey = LowerMeasurementKey | UpperMeasurementKey;

export type Measurements = Partial<Record<MeasurementKey, string>>;

export type CartLine = {
  id: string;
  garmentId: string;
  name: string;
  label: string;
  image: string;
  unitPriceNgn: number;
  qty: number;
  designNotes: string;
  measurements: Measurements;
};

export const MEASUREMENT_LABELS: Record<MeasurementKey, string> = {
  height: "Height",
  waist: "Waist",
  lap: "Lap",
  knee: "Knee",
  bootmouth: "Bootmouth",
  trouserLength: "Trouser length",
  neck: "Neck",
  shoulder: "Shoulder",
  chest: "Chest",
  handLength: "Hand length",
  roundSleeve: "Round sleeve",
  topLength: "Top length",
};

export function formatNgn(amount: number) {
  return `₦${amount.toLocaleString("en-NG")}`;
}

export function cartLineTotal(line: CartLine) {
  return line.unitPriceNgn * line.qty;
}

export function cartSubtotal(lines: CartLine[]) {
  return lines.reduce((sum, line) => sum + cartLineTotal(line), 0);
}

export function cartItemCount(lines: CartLine[]) {
  return lines.reduce((sum, line) => sum + line.qty, 0);
}

export function buildWhatsAppOrderMessage(lines: CartLine[]) {
  const parts: string[] = [
    "Hello SISE — I'd like to place an order:",
    "",
  ];

  lines.forEach((line, i) => {
    parts.push(`${i + 1}. ${line.name} (×${line.qty}) — ${formatNgn(cartLineTotal(line))}`);
    if (line.designNotes.trim()) {
      parts.push(`   Design notes: ${line.designNotes.trim()}`);
    }
    const filled = Object.entries(line.measurements).filter(
      ([, v]) => v && String(v).trim(),
    );
    if (filled.length) {
      parts.push("   Measurements (cm):");
      for (const [key, value] of filled) {
        parts.push(
          `   - ${MEASUREMENT_LABELS[key as MeasurementKey]}: ${value}`,
        );
      }
    }
    parts.push("");
  });

  parts.push(`Total: ${formatNgn(cartSubtotal(lines))}`);
  return parts.join("\n");
}

export function whatsappOrderUrl(phoneDigits: string, lines: CartLine[]) {
  const text = encodeURIComponent(buildWhatsAppOrderMessage(lines));
  return `https://wa.me/${phoneDigits}?text=${text}`;
}

export function whatsappDiscussUrl(
  phoneDigits: string,
  garmentName: string,
) {
  const text = encodeURIComponent(
    `Hello SISE — I'd like to discuss the ${garmentName}.`,
  );
  return `https://wa.me/${phoneDigits}?text=${text}`;
}
