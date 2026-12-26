import { AsYouType, getCountries, getCountryCallingCode, getExampleNumber, parsePhoneNumberFromString, validatePhoneNumberLength, type CountryCode } from "libphonenumber-js/max";
import { Metadata } from "libphonenumber-js/core";
import metadata from "libphonenumber-js/metadata.max.json";
import examples from "libphonenumber-js/mobile/examples";

export type { CountryCode };
export const DEFAULT_COUNTRY: CountryCode = "IN";

const names = new Intl.DisplayNames(["en"], { type: "region" });
export const countryName = (country: CountryCode) => names.of(country) ?? country;
export const dialCode = (country: CountryCode) => `+${getCountryCallingCode(country)}`;

/** Every country with a calling code, A to Z. */
export const COUNTRIES = getCountries()
  .map((code) => ({ code, name: countryName(code), dial: dialCode(code) }))
  .sort((a, b) => a.name.localeCompare(b.name));

/** A mobile number as people in that country write it after the country code. */
export const examplePhone = (country: CountryCode) =>
  getExampleNumber(country, examples)?.formatInternational().replace(dialCode(country), "").trim() ?? "";

const plans = new Metadata(metadata);
/** The library has this, but leaves `type` out of its own types. */
type Plan = { possibleLengths(): number[]; type(name: "MOBILE" | "FIXED_LINE"): { possibleLengths(): number[] } | undefined };

/** The most digits a mobile or landline number has in this country, without the country code and a leading 0 that is only dialled: 10 for India, 8 for Singapore. */
export function maxDigits(country: CountryCode) {
  if (country === "IN") return 10;
  plans.selectNumberingPlan(country);
  const plan = plans.numberingPlan as unknown as Plan;
  const lengths = (["MOBILE", "FIXED_LINE"] as const).flatMap((type) => plan.type(type)?.possibleLengths() ?? []);
  return Math.max(...(lengths.length ? lengths : plan.possibleLengths()));
}

/** No number in the world is longer than this, country code included. */
const MAX_FULL = 15;

/** The digits that count towards `maxDigits`. */
function ownDigits(text: string, country: CountryCode) {
  const typed = new AsYouType(country);
  typed.input(text);
  const all = text.replace(/\D/g, "");
  const own = typed.getNumber()?.nationalNumber || all;
  // "91…" can also be the start of an Indian number, so a country code without "+" counts. "1" is dialled in front in the US.
  const code = getCountryCallingCode(country);
  return code !== "1" && all === code + own ? all : own;
}

/** "919876543210" without its country code, when what is left is a right number. Anything else comes back as it is. */
export function dropCode(text: string, country: CountryCode) {
  const all = text.replace(/\D/g, "");
  const code = getCountryCallingCode(country);
  const rest = all.slice(code.length);
  return isTooLong(text, country) && all.startsWith(code) && !phoneError(rest, country) ? rest : text;
}

/** Whether the text has more digits than a number can have. A text with "+" that names no country yet is measured as a full number. */
export const isTooLong = (text: string, country: CountryCode) =>
  text.trim().startsWith("+") ? text.replace(/\D/g, "").length > MAX_FULL : ownDigits(text, country).length > maxDigits(country);

/** The text without the digits at its end that are too many. */
export function cutPhone(text: string, country: CountryCode) {
  let cut = text;
  while (isTooLong(cut, country)) cut = cut.slice(0, -1).trimEnd();
  return cut;
}

/** Spaces the digits the way the country does while someone types. */
export const formatPhone = (text: string, country: CountryCode) => new AsYouType(country).input(text);

/** The country and local number of a full number such as "+44 7400 123456", or null while it is not clear yet. */
export function readFullNumber(text: string) {
  if (!text.trim().startsWith("+")) return null;
  const phone = parsePhoneNumberFromString(text);
  if (!phone?.country) return null;
  return { country: phone.country, phone: cutPhone(phone.formatInternational().replace(dialCode(phone.country), "").trim(), phone.country) };
}

/** Same rule as the Connect apps: Indian numbers are mobiles. */
const INDIAN_MOBILE = /^[6-9]\d{9}$/;

/** What is wrong with the number for this country, or undefined when it is fine. */
export function phoneError(text: string, country: CountryCode) {
  if (!text.trim()) return "Phone number is required.";
  const name = countryName(country);
  const length = validatePhoneNumberLength(text, country);
  if (length === "TOO_SHORT") return `This number is too short for ${name}.`;
  if (length === "TOO_LONG" || isTooLong(text, country)) return `This number is too long for ${name}.`;
  const phone = parsePhoneNumberFromString(text, country);
  if (country === "IN" && phone && !INDIAN_MOBILE.test(phone.nationalNumber)) return "Enter a 10-digit mobile number that starts with 6, 7, 8, or 9.";
  if (!phone?.isValid() || phone.countryCallingCode !== getCountryCallingCode(country)) return `Enter a valid number for ${name}, such as ${examplePhone(country)}.`;
}

/** The number as it is sent to the server: "+919876543210". */
export const fullPhone = (text: string, country: CountryCode) => parsePhoneNumberFromString(text, country)?.number ?? text.trim();
