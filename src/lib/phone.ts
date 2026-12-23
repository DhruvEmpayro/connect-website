import { AsYouType, getCountries, getCountryCallingCode, getExampleNumber, parsePhoneNumberFromString, validatePhoneNumberLength, type CountryCode } from "libphonenumber-js/max";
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

/** Spaces the digits the way the country does while someone types. */
export const formatPhone = (text: string, country: CountryCode) => new AsYouType(country).input(text);

/** The country and local number of a full number such as "+44 7400 123456", or null while it is not clear yet. */
export function readFullNumber(text: string) {
  if (!text.trim().startsWith("+")) return null;
  const phone = parsePhoneNumberFromString(text);
  if (!phone?.country) return null;
  return { country: phone.country, phone: phone.formatInternational().replace(dialCode(phone.country), "").trim() };
}

/** Same rule as the Connect apps: Indian numbers are mobiles. */
const INDIAN_MOBILE = /^[6-9]\d{9}$/;

/** What is wrong with the number for this country, or undefined when it is fine. */
export function phoneError(text: string, country: CountryCode) {
  if (!text.trim()) return "Phone number is required.";
  const name = countryName(country);
  const length = validatePhoneNumberLength(text, country);
  if (length === "TOO_SHORT") return `This number is too short for ${name}.`;
  if (length === "TOO_LONG") return `This number is too long for ${name}.`;
  const phone = parsePhoneNumberFromString(text, country);
  if (country === "IN" && phone && !INDIAN_MOBILE.test(phone.nationalNumber)) return "Enter a 10-digit mobile number that starts with 6, 7, 8, or 9.";
  if (!phone?.isValid() || phone.countryCallingCode !== getCountryCallingCode(country)) return `Enter a valid number for ${name}, such as ${examplePhone(country)}.`;
}

/** The number as it is sent to the server: "+919876543210". */
export const fullPhone = (text: string, country: CountryCode) => parsePhoneNumberFromString(text, country)?.number ?? text.trim();
