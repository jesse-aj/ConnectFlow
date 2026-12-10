import { DEFAULT_COUNTRY_CODE } from "@/lib/config";

/**
 * Normalizes a phone number to E.164 (+233XXXXXXXXX).
 * Accepts: "+233 24 412 3456", "00233244123456", "0244123456", "244123456".
 * Returns null if the input cannot be turned into a valid number.
 */
export function normalizePhone(
  input: string,
  countryCode: string = DEFAULT_COUNTRY_CODE,
): string | null {
  let s = input.trim().replace(/[\s\-().]/g, "");
  if (s.startsWith("+")) {
    s = s.slice(1);
  } else if (s.startsWith("00")) {
    s = s.slice(2);
  } else if (s.startsWith("0")) {
    s = countryCode + s.slice(1);
  } else if (/^\d{9}$/.test(s)) {
    s = countryCode + s;
  }

  if (!/^[1-9]\d{7,14}$/.test(s)) return null;
  return "+" + s;
}
