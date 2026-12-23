/* The footer's giant word: letters drop in with real weight and fill with a liquid that splashes. */

type Letter = { char: string; x: number; w: number; y: number; speed: number; turn: number; squash: number; squashSpeed: number; wait: number; landed: boolean };
type Drop = { x: number; y: number; vx: number; vy: number; r: number };

/** The Connect logo's colours, left to right. */
const COLOURS = ["#ea0404", "#ff6600", "#f2d20f", "#3adf1e", "#0aa36a", "#5cd8fd", "#0d6be0"];
const COLUMNS = 180;
/** The order letters fall in, by their place in the word. */
const ORDER = [3, 0, 5, 1, 6, 2, 4];
/** How full the letters get, as a share of the word's height. */
const FULL = 0.62;
const STEP = 1 / 60;

/** Runs the word inside `box`, whose [data-letter] spans give the font and the positions. */
export function startWordmark(box: HTMLElement, canvas: HTMLCanvasElement, still: boolean) {
  const ctx = canvas.getContext("2d");
  const layer = document.createElement("canvas");
  const ink = layer.getContext("2d");
  if (!ctx || !ink) return () => {};

  const spans = [...box.querySelectorAll<HTMLElement>("[data-letter]")];
  const height = new Float32Array(COLUMNS);
  const speed = new Float32Array(COLUMNS);
  let letters: Letter[] = [];
  let drops: Drop[] = [];
  let [w, h, em, tall, baseline, level, frame, last, spare] = [0, 0, 0, 0, 0, 0, 0, 0, 0];
  let font = "";
  let liquid: CanvasGradient | null = null;
  let running = false;
  let hovered = -1;

  const column = (x: number) => Math.min(COLUMNS - 1, Math.max(0, Math.round((x / w) * (COLUMNS - 1))));
  const surface = (x: number, time: number) => {
    const swell = still ? 0 : Math.sin(x * 0.008 + time * 1.5) * 0.012 + Math.sin(x * 0.017 - time * 2.1) * 0.007;
    return h - level * tall + (height[column(x)] + swell * em) * Math.min(1, level * 3);
  };

  const measure = () => {
    const style = getComputedStyle(spans[0]);
    const dpr = Math.min(1.25, window.devicePixelRatio || 1);
    em = parseFloat(style.fontSize);
    font = `${style.fontWeight} ${em}px ${style.fontFamily}`;
    [w, h, tall] = [canvas.clientWidth, canvas.clientHeight, box.offsetHeight];
    for (const c of [canvas, layer]) {
      c.width = w * dpr;
      c.height = h * dpr;
    }
    for (const c of [ctx, ink]) {
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.font = font;
    }
    const { fontBoundingBoxAscent: up, fontBoundingBoxDescent: down } = ctx.measureText("C");
    // Where the browser itself puts the baseline inside this line height.
    baseline = h - tall / 2 + (up - down) / 2;
    liquid = ink.createLinearGradient(spans[0].offsetLeft, 0, spans[spans.length - 1].offsetLeft + em * 0.6, 0);
    COLOURS.forEach((c, i) => liquid!.addColorStop(i / (COLOURS.length - 1), c));
    spans.forEach((span, i) => {
      if (letters[i]) Object.assign(letters[i], { x: span.offsetLeft, w: span.offsetWidth });
    });
  };

  const reset = () => {
    height.fill(0);
    speed.fill(0);
    drops = [];
    level = still ? FULL : 0;
    letters = spans.map((span, i) => ({
      char: span.textContent ?? "",
      x: span.offsetLeft,
      w: span.offsetWidth,
      y: still ? 0 : -h * 1.1,
      speed: 0,
      turn: still ? 0 : (i % 2 ? 1 : -1) * 0.5,
      squash: 0,
      squashSpeed: 0,
      wait: ORDER.indexOf(i) * 0.13,
      landed: still,
    }));
  };

  const splash = (x: number, power: number) => {
    const c = column(x);
    for (let i = -5; i <= 5; i++) {
      if (speed[c + i] !== undefined) speed[c + i] += power * em * 0.02 * Math.cos((i / 5) * (Math.PI / 2));
    }
    const count = Math.min(16, Math.round(power * 9));
    for (let i = 0; i < count && drops.length < 150; i++) {
      const lean = (Math.random() - 0.5) * 2;
      drops.push({ x: x + lean * em * 0.25, y: surface(x, 0), vx: lean * em * 1.3, vy: -em * (0.8 + Math.random() * 1.5) * power, r: em * (0.008 + Math.random() * 0.018) });
    }
  };

  const step = () => {
    for (const l of letters) {
      if (l.wait > 0) {
        l.wait -= STEP;
        continue;
      }
      l.speed += em * 9 * STEP;
      l.y += l.speed * STEP;
      if (l.y >= 0) {
        const hit = l.speed / em;
        l.y = 0;
        l.speed = hit > 0.9 ? -l.speed * 0.3 : 0;
        if (hit > 0.9) {
          l.squashSpeed += hit * 1.1;
          splash(l.x + l.w / 2, Math.min(1.4, hit * 0.32));
        }
        l.landed = true;
      }
      if (l.landed) l.turn *= 0.86;
      l.squashSpeed += (-l.squash * 260 - l.squashSpeed * 13) * STEP;
      l.squash += l.squashSpeed * STEP;
    }

    const landed = letters.filter((l) => l.landed).length / letters.length;
    level += (FULL * landed - level) * 0.035;

    for (let i = 0; i < COLUMNS; i++) {
      const [left, right] = [height[Math.max(0, i - 1)], height[Math.min(COLUMNS - 1, i + 1)]];
      speed[i] += (left + right - 2 * height[i]) * 0.24 - height[i] * 0.012;
      speed[i] *= 0.972;
    }
    for (let i = 0; i < COLUMNS; i++) height[i] = Math.max(-em * 0.3, Math.min(em * 0.3, height[i] + speed[i]));

    drops = drops.filter((d) => {
      d.vy += em * 6 * STEP;
      d.x += d.vx * STEP;
      d.y += d.vy * STEP;
      return d.vy < 0 || d.y < h - level * tall;
    });
  };

  const eachLetter = (c: CanvasRenderingContext2D, paint: (char: string) => void) => {
    for (const l of letters) {
      c.save();
      c.translate(l.x + l.w / 2, baseline + l.y);
      c.rotate(l.turn);
      c.scale(1 + l.squash * 0.5, 1 - l.squash);
      c.translate(-l.w / 2, 0);
      paint(l.char);
      c.restore();
    }
  };

  const draw = (time: number) => {
    // Letter shapes first, then the liquid only where they are.
    ink.globalCompositeOperation = "source-over";
    ink.clearRect(0, 0, w, h);
    ink.fillStyle = "#000";
    eachLetter(ink, (char) => ink.fillText(char, 0, 0));
    ink.globalCompositeOperation = "source-in";
    ink.fillStyle = liquid!;
    ink.beginPath();
    ink.moveTo(0, h);
    for (let i = 0; i < COLUMNS; i++) {
      const x = (i / (COLUMNS - 1)) * w;
      ink.lineTo(x, level < 0.005 ? h : surface(x, time));
    }
    ink.lineTo(w, h);
    ink.fill();
    // A bright rim along the surface.
    ink.globalCompositeOperation = "source-atop";
    ink.strokeStyle = "rgba(255,255,255,0.55)";
    ink.lineWidth = Math.max(2, em * 0.014);
    ink.beginPath();
    for (let i = 0; i < COLUMNS; i++) {
      const x = (i / (COLUMNS - 1)) * w;
      ink.lineTo(x, surface(x, time));
    }
    ink.stroke();

    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(layer, 0, 0, w, h);
    ctx.strokeStyle = "rgba(245,241,229,0.24)";
    ctx.lineWidth = 1.2;
    eachLetter(ctx, (char) => ctx.strokeText(char, 0, 0));
    ctx.fillStyle = liquid!;
    ctx.beginPath();
    for (const d of drops) {
      ctx.moveTo(d.x + d.r, d.y);
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    }
    ctx.fill();
  };

  const loop = (now: number) => {
    frame = requestAnimationFrame(loop);
    // Fixed steps, so the fall looks the same on every screen; a long pause is not replayed.
    spare = Math.min(STEP * 4, spare + (now - (last || now)) / 1000);
    last = now;
    if (spare < STEP) return;
    for (; spare >= STEP; spare -= STEP) step();
    draw(now / 1000);
  };

  const stop = () => {
    cancelAnimationFrame(frame);
    running = false;
    last = 0;
  };
  /** Falls again each time the footer comes back into view. */
  const watch = new IntersectionObserver(
    ([entry]) => {
      if (still) return;
      if (!entry.isIntersecting) stop();
      else if (!running && entry.intersectionRatio >= 0.3) {
        running = true;
        reset();
        frame = requestAnimationFrame(loop);
      }
    },
    { threshold: [0, 0.3] },
  );

  const letterAt = (x: number) => letters.findIndex((l) => x >= l.x && x < l.x + l.w);
  const onMove = (event: PointerEvent) => {
    const x = event.clientX - canvas.getBoundingClientRect().left;
    speed[column(x)] += Math.max(-1, Math.min(1, event.movementX / 14)) * em * 0.03;
    const at = letterAt(x);
    if (at !== hovered && letters[at]?.landed) {
      letters[at].speed = -em * 1.5;
      splash(x, 0.35);
    }
    hovered = at;
  };
  const onLeave = () => (hovered = -1);
  const onDown = (event: PointerEvent) => {
    const x = event.clientX - canvas.getBoundingClientRect().left;
    const letter = letters[letterAt(x)];
    if (!letter?.landed) return;
    letter.speed = -em * 3.2;
    splash(x, 1.4);
  };

  let resize: ResizeObserver | null = null;
  let gone = false;
  void document.fonts.ready.then(() => {
    if (gone) return;
    resize = new ResizeObserver(() => {
      measure();
      if (!letters.length) reset();
      if (still) draw(0);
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
