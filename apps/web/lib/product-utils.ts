import z from "zod";

export function binarySearch<T>(arr: T[], key: keyof T, searchTerm: string): T[] {
  if (!Array.isArray(arr) || arr.length === 0) return [];
  
  const lower = searchTerm.toLowerCase().trim();
  if (!lower) return arr;

  const results: T[] = [];
  const sorted = [...arr].sort((a, b) => {
    const aVal = String(a[key] || "").toLowerCase();
    const bVal = String(b[key] || "").toLowerCase();
    return aVal.localeCompare(bVal);
  });

  let left = 0;
  let right = sorted.length - 1;
  let firstMatch = -1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const midVal = String(sorted[mid][key] || "").toLowerCase();
    if (midVal >= lower) {
      firstMatch = mid;
      right = mid - 1;
    } else {
      left = mid + 1;
    }
  }

  if (firstMatch === -1) return [];

  for (let i = firstMatch; i < sorted.length; i++) {
    const val = String(sorted[i][key] || "").toLowerCase();
    if (val.startsWith(lower)) {
      results.push(sorted[i]);
    } else {
      break;
    }
  }

  return results;
}

export const orderSchema = z.object({
  firstName: z.string().min(2, "الاسم مطلوب (على الأقل حرفين)"),
  lastName: z.string().min(2, "اللقب مطلوب (على الأقل حرفين)"),
  phone: z.string().regex(/^[0-9]{10,12}$/, "رقم هاتف غير صحيح (10-12 رقم)"),
  wilayaId: z.string().min(1, "الولاية مطلوبة"),
  communeId: z.string().min(1, "البلدية مطلوبة"),
});

export type OrderFormValues = z.infer<typeof orderSchema>;