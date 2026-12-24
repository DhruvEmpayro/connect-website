import { PRODUCTS, type Product } from "@/config/about";

export type Roof = "cross" | "chimney" | "awning" | "antenna" | "plain";
type Spot = { x: number; y: number };
export type Business = { name: string; ask: string; product: Product; colour: string; roof: Roof; floors: number; wide: Spot; narrow?: Spot };

const CONNECT: Product = { name: "Connect", text: "Chat, calls, meetings, and files", path: "/", logo: "/images/connect-mark.webp", colour: "#17607f" };
const productOf = (name: string) => PRODUCTS.find((product) => product.name === name) ?? CONNECT;

const place = (name: string, product: string, ask: string, roof: Roof, floors: number, wide: Spot, narrow?: Spot): Business => {
  const found = productOf(product);
  return { name, ask, product: found, colour: found.colour ?? "#DB2777", roof, floors, wide, narrow };
};

/** The businesses in the town, in the order they are referred. Without a `narrow` spot, one is left out on phones. */
export const BUSINESSES: Business[] = [
  place("Clinic", "Connect", "I know a clinic that needs secure team chat.", "cross", 3, { x: 450, y: 400 }, { x: 105, y: 520 }),
  place("Factory", "HRMS", "I know a factory that still tracks leave on paper.", "chimney", 3, { x: 1290, y: 250 }, { x: 520, y: 235 }),
  place("Shop", "Payroll", "I know a shop that runs salaries by hand.", "awning", 2, { x: 1150, y: 400 }, { x: 535, y: 520 }),
  place("Agency", "Projects", "I know an agency that loses track of tasks.", "plain", 4, { x: 310, y: 250 }, { x: 120, y: 235 }),
  place("Startup", "Performance", "I know a startup that wants proper reviews.", "antenna", 3, { x: 800, y: 185 }, { x: 320, y: 215 }),
  place("Office", "Assets", "I know an office that can't find its laptops.", "antenna", 5, { x: 1455, y: 390 }),
  place("Call centre", "Hiring", "I know a call centre that is hiring 20 people.", "plain", 4, { x: 145, y: 390 }),
];

export const WIDE = { width: 1600, height: 580, you: { x: 800, y: 485 } };
export const NARROW = { width: 640, height: 880, you: { x: 320, y: 645 } };
