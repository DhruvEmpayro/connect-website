import { COUNTRIES, cutPhone, examplePhone, formatPhone, fullPhone, isTooLong, maxDigits, phoneError, readFullNumber, type CountryCode } from "@/lib/phone";

const digits = (text: string) => text.replace(/\D/g, "");

describe("maxDigits", () => {
  it.each<[CountryCode, number]>([["IN", 10], ["US", 10], ["GB", 10], ["SG", 8], ["AE", 9], ["AU", 9], ["CN", 11], ["BR", 11]])("%s takes %i digits", (country, max) => {
    expect(maxDigits(country)).toBe(max);
  });
});

describe("every country", () => {
  it.each(COUNTRIES.map((c) => [c.name, c.code] as const))("%s: accepts its own number and no more than its longest one", (_, country) => {
    const example = examplePhone(country);
    expect(phoneError(example, country)).toBeUndefined();
    expect(isTooLong(example, country)).toBe(false);
    expect(readFullNumber(fullPhone(example, country))?.phone).toBeTruthy();

    // Digits added one by one: the text stops at the limit and stays there.
    let text = digits(example);
    for (let i = 0; i < 20; i++) text = cutPhone(formatPhone(`${text}5`, country), country);
    expect(isTooLong(text, country)).toBe(false);
    expect(isTooLong(`${text}5`, country)).toBe(true);
    expect(phoneError(`${text}55`, country)).toMatch(/too long/);
  });
});

describe("phoneError for India", () => {
  it.each(["9876543210", "98765 43210", "09876543210", "6000000000"])("accepts %s", (text) => expect(phoneError(text, "IN")).toBeUndefined());
  it.each(["", "   "])("asks for a number when it is %j", (text) => expect(phoneError(text, "IN")).toMatch(/required/));
  it.each(["9", "98765", "987654321", "5876543210", "1234567890", "98765432101"])("refuses %s", (text) => expect(phoneError(text, "IN")).toBeTruthy());
});

describe("phoneError for other countries", () => {
  it("refuses an Indian number for Singapore", () => expect(phoneError("9876543210", "SG")).toMatch(/too long for Singapore/));
  it("refuses a Singapore number for India", () => expect(phoneError("81234567", "IN")).toBeTruthy());
  it("accepts a UK number with the leading 0", () => expect(phoneError("07400 123456", "GB")).toBeUndefined());
  it("refuses a number of another country", () => expect(phoneError("+44 7400 123456", "IN")).toBeTruthy());
});

describe("cutPhone", () => {
  it("does not count the leading 0 that is only dialled", () => expect(digits(cutPhone("07400123456789", "GB"))).toBe("07400123456"));
  it("leaves a number that fits alone", () => expect(cutPhone("98765 43210", "IN")).toBe("98765 43210"));
  it("stops a full number at 15 digits", () => expect(digits(cutPhone("+99999999999999999999", "IN"))).toHaveLength(15));
});
