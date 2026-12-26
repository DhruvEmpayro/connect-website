"use client";

import { createElement, useRef, type CSSProperties } from "react";
import Image from "next/image";
import { motion, useTransform, type MotionValue } from "framer-motion";
import { Layers } from "lucide-react";
import { between } from "@/components/features/overview/tourTimeline";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PRODUCTS, type Product } from "@/config/about";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { usePinnedProgress } from "@/hooks/usePinnedProgress";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const EMPAYRO_URL = "https://empayro.com";
const CONNECT: Product = { name: "Connect", text: "Chat, calls, meetings, and files", path: "/chat", logo: "/images/connect-mark.webp" };

/** One place in the puzzle. */
const W = 300;
const H = 210;
/** Sides of a piece, one entry per place it covers: 1 has a knob, -1 a hole, 0 is straight. */
type Piece = { product: Product; col: number; row: number; top: number[]; right: number; bottom: number[]; left: number; from: { x: number; y: number; turn: number } };
const [hrms, payroll, projects, performance, assets, hiring] = PRODUCTS;
const PIECES: Piece[] = [
  { product: hrms, col: 0, row: 0, top: [0], right: 1, bottom: [-1], left: 0, from: { x: -620, y: 60, turn: -40 } },
  { product: payroll, col: 1, row: 0, top: [0], right: -1, bottom: [-1], left: -1, from: { x: -260, y: 560, turn: 28 } },
  { product: projects, col: 2, row: 0, top: [0], right: 1, bottom: [-1], left: 1, from: { x: 260, y: 560, turn: -24 } },
  { product: performance, col: 3, row: 0, top: [0], right: 0, bottom: [-1], left: -1, from: { x: 620, y: 60, turn: 36 } },
  { product: assets, col: 0, row: 1, top: [1], right: -1, bottom: [0], left: 0, from: { x: -560, y: 210, turn: 34 } },
  { product: hiring, col: 3, row: 1, top: [1], right: 0, bottom: [0], left: -1, from: { x: 560, y: 220, turn: -38 } },
  { product: CONNECT, col: 1, row: 1, top: [1, 1], right: 1, bottom: [0, 0], left: 1, from: { x: 0, y: 460, turn: 0 } },
];

type Point = [number, number];
/** Rounding of the four corners of the whole board. Inside it the pieces fit exactly. */
const ROUND = 30;

/** The knob or hole in the middle of the side from `a` to `b`, walked clockwise. */
function tab([ax, ay]: Point, [bx, by]: Point, knob: number) {
  if (!knob) return "";
  const length = Math.hypot(bx - ax, by - ay);
  const [dx, dy] = [(bx - ax) / length, (by - ay) / length];
  // `out` points away from the piece.
  const at = (along: number, out: number) => `${ax + dx * (length / 2 + along) + dy * out * knob} ${ay + dy * (length / 2 + along) - dx * out * knob}`;
  return `L${at(-13, 0)} C${at(-6, 9)} ${at(-25, 10)} ${at(-25, 22)} C${at(-25, 36)} ${at(-12, 42)} ${at(0, 42)} C${at(12, 42)} ${at(25, 36)} ${at(25, 22)} C${at(25, 10)} ${at(6, 9)} ${at(13, 0)}`;
}

function outline({ top, right, bottom, left, col, row }: Piece) {
  const w = top.length * W;
  const corner = (outside: boolean) => (outside ? ROUND : 0);
  const [first, last] = [col === 0, col + top.length === 4];
  const [tl, tr, br, bl] = [first && row === 0, last && row === 0, last && row === 1, first && row === 1].map(corner);
  return [
    `M${tl} 0`,
    ...top.map((knob, i) => tab([i * W, 0], [(i + 1) * W, 0], knob)),
    `L${w - tr} 0 A${tr} ${tr} 0 0 1 ${w} ${tr}`,
    tab([w, 0], [w, H], right),
    `L${w} ${H - br} A${br} ${br} 0 0 1 ${w - br} ${H}`,
    ...bottom.map((knob, i) => tab([w - i * W, H], [w - (i + 1) * W, H], knob)),
    `L${bl} ${H} A${bl} ${bl} 0 0 1 0 ${H - bl}`,
    tab([0, H], [0, 0], left),
    `L0 ${tl} A${tl} ${tl} 0 0 1 ${tl} 0 Z`,
  ].join(" ");
}

/** A product's own colour, for its border when pointed at. */
const edge = ({ colour = "#e8601c" }: Product) => ({ "--edge": colour, "--edge-soft": `color-mix(in srgb, ${colour} 32%, #fff)` }) as CSSProperties;
/** The Connect mark, from its red end to its blue one. */
const MARK = ["#ff4b2e", "#ff8a1f", "#f2d20f", "#4be03a", "#5cd8fd", "#4a9bff"];

const Heading = () => (
  <div className="text-center">
    <Eyebrow icon={Layers}>The EMPAYRO platform</Eyebrow>
    <h2 className="heading-display mt-3 text-3xl font-bold text-navy sm:text-5xl lg:[@media(max-height:800px)]:text-4xl">Connect is one piece of EMPAYRO.</h2>
    <p className="mx-auto mt-3 max-w-3xl text-balance text-muted">EMPAYRO runs your people, payroll, and projects. Connect keeps those people talking. Use it on its own, or together with any other EMPAYRO product.</p>
  </div>
);

/** The EMPAYRO products are puzzle pieces. They come from all sides, and Connect goes in last. */
export function ProductPuzzle() {
  const wide = useIsDesktop(1280);
  const reduce = useReducedMotion();
  return wide && !reduce ? <Puzzle /> : <ProductList />;
}

function Puzzle() {
  const ref = useRef<HTMLElement>(null);
  const p = usePinnedProgress(ref);
  return (
    <section ref={ref} className="relative h-[260svh]">
      <div className="sticky top-0 flex h-svh flex-col items-center justify-center gap-10 overflow-hidden pt-20">
        <Heading />
        <div className="relative shrink-0" style={{ width: W * 4, height: H * 2 }}>
          {PIECES.map((piece, i) => (
            <PuzzlePiece key={piece.product.name} piece={piece} index={i} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PuzzlePiece({ piece, index, p }: { piece: Piece; index: number; p: MotionValue<number> }) {
  const { product, col, row, from } = piece;
  const connect = product === CONNECT;
  const start = connect ? 0.58 : 0.04 + index * 0.06;
  const transform = useTransform(p, (v) => {
    const away = 1 - between(v, start, start + 0.3);
    return away === 0 ? "none" : `translate(${(from.x * away).toFixed(1)}px, ${(from.y * away).toFixed(1)}px) rotate(${(from.turn * away).toFixed(2)}deg)`;
  });
  const glow = useTransform(p, (v) => between(v, 0.84, 0.94));
  const width = piece.top.length * W;
  const path = outline(piece);
  return (
    <motion.div className={cn("absolute", connect ? "z-10" : "hover:z-20")} style={{ left: col * W, top: row * H, width, height: H, transform }}>
      <ProductLink product={product} className="group focus-ring relative flex h-full items-center rounded-2xl">
        <svg aria-hidden viewBox={`0 0 ${width} ${H}`} className="absolute inset-0 h-full w-full overflow-visible drop-shadow-[0_6px_9px_rgba(31,29,26,0.09)]">
          <path
            d={path}
            strokeWidth="1.5"
            strokeLinejoin="round"
            className={cn("transition-[stroke,fill] duration-300", connect ? "fill-[#17607f] stroke-[#17607f]" : "fill-[#fff] stroke-[#d3dce2] group-hover:fill-[color-mix(in_srgb,var(--edge)_5%,#fff)] group-hover:stroke-(--edge)")}
          />
          {connect ? (
            <>
              <linearGradient id="connect-piece-edge" gradientUnits="userSpaceOnUse" x1="-42" y1="0" x2={width + 42} y2="0">
                {MARK.map((colour, i) => (
                  <stop key={colour} offset={i / (MARK.length - 1)} stopColor={colour} />
                ))}
              </linearGradient>
              <motion.path d={path} fill="none" stroke="url(#connect-piece-edge)" strokeWidth="3.5" strokeLinejoin="round" style={{ opacity: glow }} />
            </>
          ) : null}
        </svg>
        <span className={cn("relative flex w-full items-center", connect ? "justify-center gap-6 px-16 text-[#fff]" : cn("flex-col px-14 text-center", row === 0 && "pb-7"))}>
          <ProductMark product={product} big={connect} />
          <span>
            <span className={cn("heading-display block font-bold", connect ? "text-3xl" : "mt-2.5 text-lg text-navy")}>{product.name}</span>
            <span className={cn("mt-0.5 block leading-snug", connect ? "text-base text-[#fff]/85" : "text-sm text-muted")}>{product.text}</span>
          </span>
        </span>
      </ProductLink>
    </motion.div>
  );
}

const ProductLink = ({ product, className, children }: { product: Product; className: string; children: React.ReactNode }) => (
  <a href={`${EMPAYRO_URL}${product.path}`} target="_blank" rel="noopener noreferrer" className={className} style={edge(product)}>
    {children}
  </a>
);

function ProductMark({ product: { logo, icon, colour }, big = false }: { product: Product; big?: boolean }) {
  return (
    <span className={cn("grid shrink-0 place-items-center rounded-2xl bg-[#fff] text-[#fff]", big ? "h-24 w-24 p-3" : "h-12 w-12", logo && !big && "border border-border p-2")} style={{ background: colour }}>
      {logo ? <Image src={logo} alt="" width={96} height={96} className="h-full w-full object-contain" /> : null}
      {icon ? createElement(icon, { className: "h-6 w-6", "aria-hidden": true }) : null}
    </span>
  );
}

const ProductList = () => (
  <section className="section-shell">
    <Container>
      <Heading />
      <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[CONNECT, ...PRODUCTS].map((product) => (
          <li key={product.name} className={cn(product === CONNECT && "col-span-2")}>
            <ProductLink product={product} className={cn("focus-ring flex h-full flex-col justify-center rounded-3xl border p-5", product === CONNECT ? "border-transparent bg-[#17607f] text-[#fff]" : "border-(--edge-soft) bg-[#fff] text-navy transition-colors duration-300 hover:border-(--edge)")}>
              <ProductMark product={product} />
              <span className="mt-3 font-bold">{product.name}</span>
              <span className="text-sm opacity-80">{product.text}</span>
            </ProductLink>
          </li>
        ))}
      </ul>
    </Container>
  </section>
);
