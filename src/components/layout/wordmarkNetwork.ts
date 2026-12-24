/* The footer's giant word: scattered dots find each other and connect into the letters, then stay still. */

type Dot = { x: number; y: number; vx: number; vy: number; homeX: number; homeY: number; wait: number; size: number; hue: number; links: number[] };

/** The Connect logo's colours, left to right. */
const COLOURS = ["#ea0404", "#ff6600", "#f2d20f", "#3adf1e", "#0aa36a", "#5cd8fd", "#0d6be0"];
/** Dots and lines are painted in this many colour steps, one path each. */
const HUES = 16;
const STEP = 1 / 60;

/** Colour at `k` (0 → 1) along the logo's colours, a little lighter so thin lines show on the dark footer. */
function colourAt(k: number) {
  const at = Math.min(COLOURS.length - 1.001, k * (COLOURS.length - 1));
  const i = Math.floor(at);
  const part = (hex: string, c: number) => parseInt(hex.slice(1 + c * 2, 3 + c * 2), 16);
  const rgb = [0, 1, 2].map((c) => {
    const v = part(COLOURS[i], c) + (part(COLOURS[i + 1], c) - part(COLOURS[i], c)) * (at - i);
    return Math.round(v + (255 - v) * 0.14);
  });
  return `rgb(${rgb.join(",")})`;
}
const PALETTE = Array.from({ length: HUES }, (_, i) => colourAt(i / (HUES - 1)));

/** One ready-made dot per colour, side by side: copying them is much quicker than drawing a thousand circles. */
const STAMP = 32;
function drawStamps() {
  const sheet = document.createElement("canvas");
  sheet.width = STAMP * HUES;
  sheet.height = STAMP;
  const ink = sheet.getContext("2d");
  PALETTE.forEach((colour, i) => {
    if (!ink) return;
    ink.fillStyle = colour;
    ink.beginPath();
    ink.arc((i + 0.5) * STAMP, STAMP / 2, STAMP / 2 - 1, 0, Math.PI * 2);
    ink.fill();
  });
  return sheet;
}

/** Runs the word inside `box`, whose [data-letter] spans give the font and the positions. */
export function startWordmark(box: HTMLElement, canvas: HTMLCanvasElement, still: boolean) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  const stamps = drawStamps();
  const spans = [...box.querySelectorAll<HTMLElement>("[data-letter]")];
  const pointer = { x: 0, y: 0, on: false };
  let dots: Dot[] = [];
  let [w, h, em, gap, baseline, frame, last, spare, clock] = [0, 0, 0, 0, 0, 0, 0, 0, 0];
  /** No dot goes above this line: the footer's links are there. */
  let ceiling = 0;
  let font = "";
  let fill: CanvasGradient | null = null;
  let running = false;
  let resting = false;

  /** Dots on the outline of the letters and evenly inside them, each linked to its neighbours. */
  const build = () => {
    const sheet = document.createElement("canvas");
    sheet.width = Math.ceil(w);
    sheet.height = Math.ceil(h);
    const ink = sheet.getContext("2d", { willReadFrequently: true });
    if (!ink) return;
    ink.font = font;
    spans.forEach((span) => ink.fillText(span.textContent ?? "", span.offsetLeft, baseline));
    const { data } = ink.getImageData(0, 0, sheet.width, sheet.height);
    const inside = (x: number, y: number) => data[(Math.round(y) * sheet.width + Math.round(x)) * 4 + 3] > 128;

    const cells = new Map<string, number[]>();
    const cell = (x: number, y: number) => [Math.floor(x / (gap * 1.6)), Math.floor(y / (gap * 1.6))];
    const nearby = (x: number, y: number) => {
      const [cx, cy] = cell(x, y);
      const found: number[] = [];
      for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) found.push(...(cells.get(`${cx + i},${cy + j}`) ?? []));
      return found;
    };
    const left = spans[0].offsetLeft;
    const end = spans[spans.length - 1];
    const span = end.offsetLeft + end.offsetWidth - left;
    dots = [];
    const add = (x: number, y: number, space: number, size: number) => {
      if (nearby(x, y).some((i) => Math.hypot(dots[i].homeX - x, dots[i].homeY - y) < space)) return;
      const key = cell(x, y).join();
      cells.set(key, [...(cells.get(key) ?? []), dots.length]);
      const along = Math.min(1, Math.max(0, (x - left) / span));
      dots.push({ x, y, vx: 0, vy: 0, homeX: x, homeY: y, wait: 0, size, hue: Math.round(along * (HUES - 1)), links: [] });
    };
    for (let y = 1; y < sheet.height - 1; y++) {
      for (let x = 1; x < sheet.width - 1; x++) {
        if (inside(x, y) && !(inside(x - 1, y) && inside(x + 1, y) && inside(x, y - 1) && inside(x, y + 1))) add(x, y, gap * 0.72, 1.15);
      }
    }
    for (let row = 0; row * gap * 0.87 < sheet.height - 1; row++) {
      for (let x = (row % 2) * gap * 0.5 + 1; x < sheet.width - 1; x += gap) {
        if (inside(x, row * gap * 0.87)) add(x, row * gap * 0.87, gap * 0.7, 0.8 + Math.random() * 0.5);
      }
    }
    dots.forEach((a, i) => {
      for (const j of nearby(a.homeX, a.homeY)) {
        const b = dots[j];
        if (j > i && Math.hypot(a.homeX - b.homeX, a.homeY - b.homeY) < gap * 1.42 && inside((a.homeX + b.homeX) / 2, (a.homeY + b.homeY) / 2)) {
          a.links.push(j);
        }
      }
    });
  };

  const measure = () => {
    const style = getComputedStyle(spans[0]);
    const dpr = Math.min(1.5, window.devicePixelRatio || 1);
    em = parseFloat(style.fontSize);
    gap = Math.max(5.5, em * 0.05);
    font = `${style.fontWeight} ${em}px ${style.fontFamily}`;
    [w, h] = [canvas.clientWidth, canvas.clientHeight];
    ceiling = h - box.offsetHeight - 12;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = font;
    const { fontBoundingBoxAscent: up, fontBoundingBoxDescent: down } = ctx.measureText("C");
    // Where the browser itself puts the baseline inside this line height.
    baseline = h - box.offsetHeight / 2 + (up - down) / 2;
    const end = spans[spans.length - 1];
    fill = ctx.createLinearGradient(spans[0].offsetLeft, 0, end.offsetLeft + end.offsetWidth, 0);
    COLOURS.forEach((c, i) => fill!.addColorStop(i / (COLOURS.length - 1), c));
    build();
  };

  /** Everyone is somewhere else; the word comes together from left to right. */
  const scatter = () => {
    clock = 0;
    for (const d of dots) {
      d.x = Math.random() * w;
      d.y = ceiling + (h * 0.98 - ceiling) * Math.random();
      d.vx = (Math.random() - 0.5) * 40;
      d.vy = (Math.random() - 0.5) * 40;
      d.wait = 0.25 + (d.homeX / w) * 1.1 + Math.random() * 0.45;
    }
  };

  const step = () => {
    clock += STEP;
    const reach = em * 0.34;
    let fastest = clock < 2.6 ? Infinity : 0;
    for (const d of dots) {
      if (d.wait > 0) d.wait -= STEP;
      else {
        d.vx += (d.homeX - d.x) * 55 * STEP;
        d.vy += (d.homeY - d.y) * 55 * STEP;
        d.vx *= 0.885;
        d.vy *= 0.885;
      }
      if (pointer.on) {
        const [dx, dy] = [d.x - pointer.x, d.y - pointer.y];
        const far = Math.hypot(dx, dy) || 1;
        if (far < reach) {
          const push = (1 - far / reach) * em * 11 * STEP;
          d.vx += (dx / far) * push;
          d.vy += (dy / far) * push;
        }
      }
      d.x += d.vx * STEP;
      d.y += d.vy * STEP;
      if (d.y < ceiling) {
        d.y = ceiling;
        d.vy = Math.abs(d.vy) * 0.5;
      }
      fastest = Math.max(fastest, Math.abs(d.vx), Math.abs(d.vy), Math.abs(d.x - d.homeX), Math.abs(d.y - d.homeY));
    }
    resting = !pointer.on && fastest < 0.4;
  };

  const drawNetwork = () => {
    ctx.clearRect(0, 0, w, h);
    // The letters themselves glow faintly behind the network once it stands
    const formed = still ? 1 : Math.min(1, Math.max(0, (clock - 1.3) / 1.2));
    ctx.globalAlpha = formed * 0.2;
    ctx.fillStyle = fill!;
    spans.forEach((span) => ctx.fillText(span.textContent ?? "", span.offsetLeft, baseline));

    // A line exists only while its two dots are close: firm, or stretched thin.
    const firm = Array.from({ length: HUES }, () => new Path2D());
    const thin = Array.from({ length: HUES }, () => new Path2D());
    dots.forEach((a) => {
      for (const j of a.links) {
        const b = dots[j];
        const far = Math.hypot(a.x - b.x, a.y - b.y);
        if (far > gap * 3.4) continue;
        const path = (far < gap * 1.8 ? firm : thin)[a.hue];
        path.moveTo(a.x, a.y);
        path.lineTo(b.x, b.y);
      }
    });
    const radius = Math.max(1.3, em * 0.0092);
    ctx.lineWidth = Math.max(0.8, em * 0.0042);
    PALETTE.forEach((colour, i) => {
      ctx.strokeStyle = colour;
      ctx.globalAlpha = 0.72;
      ctx.stroke(firm[i]);
      ctx.globalAlpha = 0.25;
      ctx.stroke(thin[i]);
    });
    ctx.globalAlpha = 1;
    for (const d of dots) {
      const r = radius * d.size;
      ctx.drawImage(stamps, d.hue * STAMP, 0, STAMP, STAMP, d.x - r, d.y - r, r * 2, r * 2);
    }
  };

  const draw = () => {
    drawNetwork();

    // The pointer joins the network
    if (pointer.on) {
      ctx.strokeStyle = "#fff";
      ctx.globalAlpha = 0.4;
      ctx.beginPath();
      for (const d of dots) {
        const far = Math.hypot(d.x - pointer.x, d.y - pointer.y);
        if (far < em * 0.36 && far > em * 0.2) {
          ctx.moveTo(pointer.x, pointer.y);
          ctx.lineTo(d.x, d.y);
        }
      }
      ctx.stroke();
    }

    ctx.globalAlpha = 1;
  };

  const loop = (now: number) => {
    frame = requestAnimationFrame(loop);
    // Fixed steps, so it moves the same on every screen; a long pause is not replayed.
    spare = Math.min(STEP * 4, spare + (now - (last || now)) / 1000);
    last = now;
    if (spare < STEP) return;
    for (; spare >= STEP; spare -= STEP) step();
    draw();
    // Everyone is home: nothing more to draw until the pointer comes by.
    if (resting) sleep();
  };
  const sleep = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
  };
  const wake = () => {
    if (running && !frame) frame = requestAnimationFrame(loop);
  };
  const stop = () => {
    sleep();
    running = false;
  };
  /** Comes together again each time the footer comes back into view. */
  const watch = new IntersectionObserver(
    ([entry]) => {
      if (still) return;
      if (!entry.isIntersecting) stop();
      else if (!running && entry.intersectionRatio >= 0.3) {
        running = true;
        scatter();
        wake();
      }
    },
    { threshold: [0, 0.3] },
  );

  const place = (event: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    pointer.x = event.clientX - r.left;
    pointer.y = event.clientY - r.top;
  };
  const onMove = (event: PointerEvent) => {
    place(event);
    pointer.on = event.pointerType === "mouse";
    wake();
  };
  const onLeave = () => (pointer.on = false);
  /** A click breaks the connections around it; they find each other again. */
  const onDown = (event: PointerEvent) => {
    place(event);
    wake();
    for (const d of dots) {
      const [dx, dy] = [d.x - pointer.x, d.y - pointer.y];
      const far = Math.hypot(dx, dy) || 1;
      const power = Math.max(0, 1 - far / (em * 1.5)) * em * 7;
      d.vx += (dx / far) * power * (0.6 + Math.random() * 0.8);
      d.vy += (dy / far) * power * (0.6 + Math.random() * 0.8);
    }
  };

  let resize: ResizeObserver | null = null;
  let gone = false;
  void document.fonts.ready.then(() => {
    if (gone) return;
    resize = new ResizeObserver(() => {
      measure();
      if (still) draw();
      else wake();
    });
    resize.observe(box);
    watch.observe(box);
    if (still) return;
    box.addEventListener("pointermove", onMove);
    box.addEventListener("pointerleave", onLeave);
    box.addEventListener("pointerdown", onDown);
  });

  return () => {
    gone = true;
    stop();
    resize?.disconnect();
    watch.disconnect();
    box.removeEventListener("pointermove", onMove);
    box.removeEventListener("pointerleave", onLeave);
    box.removeEventListener("pointerdown", onDown);
  };
}
