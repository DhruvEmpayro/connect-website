import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const SRC = join(__dirname, "../src");

/** Pictures of the Connect app: they copy its screens at a smaller scale, with their own text sizes. */
const APP_PICTURES = /connect-ui|mockups|demos\/(?!PhoneDemo)|detail\/action\/(?!\w+Scene\.tsx|ActionStage)|detail\/hero\/ui|SecureFlowVisual/;

const files = (readdirSync(SRC, { recursive: true }) as string[]).map((file) => file.replace(/\\/g, "/")).filter((file) => file.endsWith(".tsx") && !APP_PICTURES.test(file));

/** The ten sizes are listed in src/app/globals.css. */
describe("site text sizes", () => {
  it.each(files)("%s uses the shared scale", (file) => {
    const text = readFileSync(join(SRC, file), "utf8");
    expect(text.match(/text-\[[\d.]+(px|rem)\]|\btext-(xl|8xl|9xl)\b/g) ?? []).toEqual([]);
  });
});
